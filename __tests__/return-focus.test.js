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
