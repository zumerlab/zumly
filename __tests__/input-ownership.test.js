import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { userEvent } from '@vitest/browser/context'
import { Zumly } from '../src/zumly.js'
import { dispatchTouch } from './touch.js'
import '../src/style.css'

const view = content => `<div class="z-view" style="width:400px;height:300px">${content}</div>`
const views = {
  home: view('<button class="zoom-me" data-to="detail">Open</button>'),
  detail: view(`
    <div data-orbit-interactive tabindex="0"><span>Camera</span></div>
    <div data-z-interactive tabindex="0">
      <span>Map</span>
      <button class="zoom-me" data-to="next">Open next</button>
    </div>
    <div class="zoom-me" data-to="next">
      <button id="action">Edit</button><input type="checkbox">
    </div>
    <a class="zoom-me" data-to="next" href="#next">Link</a>
    <select><option>First</option><option>Second</option></select>
    <p>Background</p>`),
  next: view('Next'),
}
const params = { bubbles: true, cancelable: true }
const wheel = (el, ctrlKey = false) => el.dispatchEvent(new WheelEvent('wheel', { ...params, deltaY: 100, ctrlKey }))
const keyUp = (el, key) => el.dispatchEvent(new KeyboardEvent('keyup', { ...params, key }))
const mouse = (el, type, options) => el.dispatchEvent(new MouseEvent(type, { ...params, detail: 1, ...options }))

function click (el) {
  mouse(el, 'mousedown')
  mouse(el, 'mouseup')
  mouse(el, 'click')
}

function touch (el, type, ...xs) {
  dispatchTouch(el, type, xs.map(x => [x, 50]))
}

function swipe (el) {
  touch(el, 'touchstart', 180)
  touch(el, 'touchmove', 90)
  touch(el, 'touchend', 90)
}

function pinch (el) {
  touch(el, 'touchstart', 100)
  touch(el, 'touchstart', 100, 200)
  touch(el, 'touchmove', 100, 145)
  touch(el, 'touchend', 100, 145)
}

let app, detail
beforeEach(async () => {
  document.body.innerHTML = '<div class="zumly-canvas" style="width:800px;height:600px"></div>'
  app = new Zumly({
    mount: '.zumly-canvas', initialView: 'home', views,
    transitions: { driver: 'none' }, inputs: { pinch: true },
  })
  await app.init()
  await app.zoomTo('detail')
  detail = app.canvas.querySelector('.is-current-view')
})

afterEach(() => {
  app.destroy()
  vi.restoreAllMocks()
  document.body.innerHTML = ''
})

it.each(['data-orbit-interactive', 'data-z-interactive'])('leaves arrows, wheel and gestures to %s', attr => {
  const box = detail.querySelector(`[${attr}]`)
  const mark = box.querySelector('span')
  const out = vi.spyOn(app, 'zoomOut').mockResolvedValue()
  box.focus()
  expect(keyUp(box, 'ArrowLeft')).toBe(true)
  expect(keyUp(box, 'ArrowDown')).toBe(true)
  expect(wheel(mark)).toBe(true)
  expect(wheel(mark, true)).toBe(true)
  swipe(mark)
  pinch(mark)
  expect(out).not.toHaveBeenCalled()
})

it.each(['[data-orbit-interactive]', 'input', 'select'])('keeps a pinch local when the first finger starts on %s', async selector => {
  const control = detail.querySelector(selector)
  const background = detail.querySelector('p')
  const out = vi.spyOn(app, 'zoomOut')
  touch(control, 'touchstart', 100)
  dispatchTouch(background, 'touchstart', [[100, 50, control], [200, 50]])
  dispatchTouch(background, 'touchmove', [[100, 50, control], [145, 50]])
  touch(background, 'touchend', 100, 145)
  expect(out).not.toHaveBeenCalled()
  expect(app.getCurrentViewName()).toBe('detail')
  pinch(background)
  await expect.poll(() => app.getCurrentViewName()).toBe('home')
})

it.each([true, false])('ignores contacts split between canvases and accepts the next tap (outer first: %s)', async outerFirst => {
  const inner = document.createElement('div')
  inner.className = 'zumly-canvas'
  detail.append(inner)
  const background = detail.querySelector('p')
  const trigger = detail.querySelector('[data-z-interactive] button')
  const out = vi.spyOn(app, 'zoomOut').mockResolvedValue()
  const first = outerFirst ? background : inner
  const second = outerFirst ? inner : background
  touch(first, 'touchstart', 180)
  dispatchTouch(second, 'touchstart', [[180, 50, first], [230, 50]])
  // The final lift belongs to the inner canvas, out of reach of the outer one.
  app.onTouchEnd({ target: background, touches: [{ target: inner }], changedTouches: [{ screenX: 90, screenY: 50 }] })
  touch(inner, 'touchend', 230)
  expect(out).not.toHaveBeenCalled()
  touch(trigger, 'touchstart', 80)
  touch(trigger, 'touchend', 80)
  await expect.poll(() => app.getCurrentViewName()).toBe('next')
})

it('leaves a canceled wheel and an editable control alone', () => {
  const out = vi.spyOn(app, 'zoomOut')
  const text = detail.querySelector('p')
  text.addEventListener('wheel', event => event.preventDefault(), { once: true })
  wheel(text)
  expect(wheel(detail.querySelector('select'))).toBe(true)
  expect(out).not.toHaveBeenCalled()
})

it.each([
  ['arrow', el => keyUp(el, 'ArrowLeft')],
  ['wheel', wheel],
  ['swipe', swipe],
  ['pinch', pinch],
])('still navigates on a background %s', async (_, send) => {
  send(detail.querySelector('p'))
  await expect.poll(() => app.getCurrentViewName()).toBe('home')
})

it('allows explicit zoom triggers inside an interactive region', async () => {
  click(detail.querySelector('[data-z-interactive] .zoom-me'))
  await expect.poll(() => app.getCurrentViewName()).toBe('next')
})

it('leaves camera gestures and controls in an open shadow root to the widget', () => {
  const card = detail.querySelector('div.zoom-me')
  const host = document.createElement('div')
  card.append(host)
  const root = host.attachShadow({ mode: 'open' })
  root.innerHTML = '<div data-orbit-interactive tabindex="0">Camera</div><input type="checkbox">'
  const out = vi.spyOn(app, 'zoomOut').mockResolvedValue()
  const into = vi.spyOn(app, 'zoomIn').mockResolvedValue()
  const camera = root.firstElementChild
  const options = { ...params, composed: true }
  camera.dispatchEvent(new KeyboardEvent('keyup', { ...options, key: 'ArrowLeft' }))
  camera.dispatchEvent(new WheelEvent('wheel', { ...options, deltaY: 100 }))
  root.querySelector('input').click()
  // On the second contact the browser exposes only the shadow host.
  camera.dispatchEvent(Object.assign(new Event('touchstart', options), { touches: [{ target: camera }] }))
  const background = detail.querySelector('p')
  dispatchTouch(background, 'touchstart', [[100, 50, host], [200, 50]])
  dispatchTouch(background, 'touchmove', [[100, 50, host], [145, 50]])
  touch(background, 'touchend', 100, 145)
  expect(out).not.toHaveBeenCalled()
  expect(into).not.toHaveBeenCalled()
})

it('respects custom controls inside a zoomable card', () => {
  const card = detail.querySelector('div.zoom-me')
  const control = document.createElement('span')
  card.append(control)
  const into = vi.spyOn(app, 'zoomIn').mockResolvedValue()
  const out = vi.spyOn(app, 'zoomOut').mockResolvedValue()
  for (const role of ['checkbox', 'switch', 'slider', 'tab']) {
    control.setAttribute('role', role)
    expect(keyUp(control, ' ')).toBe(true)
    expect(keyUp(control, 'ArrowLeft')).toBe(true)
    click(control)
  }
  expect(into).not.toHaveBeenCalled()
  expect(out).not.toHaveBeenCalled()
})

it('does not take over a nested canvas', () => {
  const inner = document.createElement('div')
  inner.className = 'zumly-canvas'
  inner.innerHTML = '<button class="zoom-me" data-to="next">Nested</button>'
  detail.append(inner)
  const out = vi.spyOn(app, 'zoomOut').mockResolvedValue()
  const into = vi.spyOn(app, 'zoomIn').mockResolvedValue()
  keyUp(inner, 'ArrowDown')
  wheel(inner)
  swipe(inner)
  mouse(inner.firstElementChild, 'mouseup')
  inner.firstElementChild.click()
  expect(out).not.toHaveBeenCalled()
  expect(into).not.toHaveBeenCalled()
})

it('keeps Enter and checkbox activation inside controls nested in a trigger', async () => {
  const into = vi.spyOn(app, 'zoomIn').mockResolvedValue()
  const button = detail.querySelector('#action')
  const activate = vi.fn()
  button.addEventListener('click', activate)
  button.focus()
  await userEvent.keyboard('{Enter}')
  expect(activate).toHaveBeenCalledTimes(1)
  const checkbox = detail.querySelector('input')
  click(checkbox)
  expect(checkbox.checked).toBe(true)
  expect(into).not.toHaveBeenCalled()
})

it('preserves modified links and respects a canceled native keyboard click', () => {
  const into = vi.spyOn(app, 'zoomIn').mockResolvedValue()
  const link = detail.querySelector('a')
  const button = detail.querySelector('[data-z-interactive] button')
  // Check the outcome after Zumly, then keep this test on the same page.
  let canceled
  app.canvas.addEventListener('click', e => { canceled = e.defaultPrevented; e.preventDefault() }, { once: true })
  mouse(link, 'mouseup', { ctrlKey: true })
  mouse(link, 'click', { ctrlKey: true })
  expect(canceled).toBe(false)
  button.addEventListener('click', e => e.preventDefault(), { once: true })
  button.click()
  expect(into).not.toHaveBeenCalled()
})
