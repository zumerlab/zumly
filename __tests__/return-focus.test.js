import { afterEach, beforeEach, expect, it } from 'vitest'
import { userEvent } from '@vitest/browser/context'
import { Zumly } from '../src/zumly.js'
import '../src/style.css'

const view = content => `<div class="z-view" style="width:400px;height:300px">${content}</div>`
const current = selector => app.canvas.querySelector(':scope > .is-current-view ' + selector)
let app

beforeEach(async () => {
  document.body.innerHTML = '<div class="zumly-canvas" style="width:800px;height:600px"></div>'
  app = new Zumly({
    mount: '.zumly-canvas',
    initialView: 'home',
    transitions: { driver: 'none' },
    views: {
      home: view(`
        <button>Home controls</button>
        <a class="zoom-me" href="#room" data-to="room" data-id="one">Room one</a>
        <button class="zoom-me" data-to="room" data-id="two" data-hide-trigger>Room two</button>
      `),
      room: view('<button>Room controls</button><div class="zoom-me" data-to="map">Open map</div>'),
      map: view('<button>Map controls</button><button class="zoom-me" data-to="detail">Details</button>'),
      detail: view('<button>Done</button>')
    }
  })
  await app.init()
})

afterEach(() => {
  app.destroy()
  document.body.replaceChildren()
})

it('returns keyboard focus to each opening control without changing focus on entry', async () => {
  const link = current('a')
  link.focus()
  await userEvent.keyboard('{Enter}')
  await expect.poll(() => app.getCurrentViewName()).toBe('room')
  expect(document.activeElement).toBe(current('button'))
  const map = current('.zoom-me')
  await app.zoomIn(map)
  await app.back()
  expect(document.activeElement).toBe(map)
  await userEvent.keyboard('{ArrowLeft}')
  await expect.poll(() => document.activeElement).toBe(link)
})

it('returns to the corresponding sibling trigger after a lateral move', async () => {
  const second = current('[data-id="two"]')
  await app.zoomIn(current('a'))
  await app.goTo('room', { mode: 'lateral', props: { id: 'two' } })
  await app.zoomOut()
  expect(document.activeElement).toBe(second)
})

it('follows the trigger restored by lateral back before leaving that depth', async () => {
  const link = current('a')
  await app.zoomIn(link)
  await app.goTo('room', { mode: 'lateral', props: { id: 'two' } })
  await app.back()
  expect(app.getZoomLevel()).toBe(2)
  await app.back()
  expect(document.activeElement).toBe(link)
})

it('restores the target ancestor’s own trigger across a multilevel jump', async () => {
  const second = current('[data-id="two"]')
  await app.zoomIn(second)
  await app.zoomIn(current('.zoom-me'))
  await app.zoomIn(current('.zoom-me'))
  expect(second.isConnected).toBe(false)
  await app.zoomOut(3)
  expect(document.activeElement).toBe(second)
})

it.each(['removed', 'hidden', 'disabled', 'inert'])('uses the first control when the trigger is %s', async state => {
  const first = current('button')
  const trigger = current('[data-id="two"]')
  await app.zoomIn(trigger)
  if (state === 'removed') trigger.remove()
  else trigger[state] = true
  await app.zoomOut()
  expect(document.activeElement).toBe(first)
})

it('uses the first control after zooming without a trigger', async () => {
  const first = current('button')
  await app.zoomTo('room')
  await app.back()
  expect(document.activeElement).toBe(first)
})

function nestedCanvasBefore (element) {
  const mount = document.createElement('div')
  mount.className = 'zumly-canvas'
  mount.style.cssText = 'width:180px;height:140px'
  element.before(mount)
  return new Zumly({
    mount,
    initialView: 'inner',
    transitions: { driver: 'none' },
    views: {
      inner: view('<button class="zoom-me" data-to="child">Inner trigger</button>'),
      child: view('<button>Inner action</button>')
    }
  })
}

it('restores the outer trigger without changing a nested canvas or its zoom path', async () => {
  const parent = current('[data-id="two"]')
  const child = nestedCanvasBefore(parent)
  try {
    await child.init()
    const innerTrigger = child.canvas.querySelector('.zoom-me')
    await child.zoomIn(innerTrigger)
    await app.zoomIn(parent)
    expect(document.activeElement).toBe(current('button'))
    expect(app.getCurrentViewName()).toBe('room')
    expect(child.getCurrentViewName()).toBe('child')
    await app.back()
    expect(document.activeElement).toBe(parent)
    expect(innerTrigger.classList.contains('zoomed')).toBe(true)
    expect(child.getCurrentViewName()).toBe('child')
    await child.back()
    expect(document.activeElement).toBe(innerTrigger)
    expect(app.getCurrentViewName()).toBe('home')
  } finally {
    child.destroy()
  }
})

it('keeps both back buttons when returning to a view with a zoomed nested canvas', async () => {
  await app.zoomIn(current('a'))
  const trigger = current('[data-to="map"]')
  const child = nestedCanvasBefore(trigger)
  const back = instance => instance.canvas.querySelector(':scope > .z-depth-nav .z-nav-back')
  try {
    await child.init()
    await child.zoomTo('child')
    const outerBack = back(app)
    const innerBack = back(child)
    expect(outerBack).not.toBeNull()
    expect(innerBack).not.toBeNull()
    await app.zoomIn(trigger)
    await app.back()
    expect(back(app)).toBe(outerBack)
    expect(back(child)).toBe(innerBack)
    expect(document.activeElement).toBe(trigger)
    innerBack.click()
    await expect.poll(() => child.getCurrentViewName()).toBe('inner')
    expect(app.getCurrentViewName()).toBe('room')
    expect(back(app)).toBe(outerBack)
  } finally {
    child.destroy()
  }
})
