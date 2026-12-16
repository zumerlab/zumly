import { expect, it } from 'vitest'
import { userEvent } from '@vitest/browser/context'
import { Zumly } from '../src/zumly.js'
import '../src/style.css'
import styles from '../src/style.css?inline'

const view = content => `<div class="z-view" style="width:400px;height:300px">${content}</div>`

it('keeps focus and keyboard navigation inside a nested shadow canvas', async () => {
  document.body.innerHTML = '<div class="zumly-canvas" style="width:800px;height:600px"></div>'
  const options = { initialView: 'home', transitions: { driver: 'none' }, lateralNav: false }
  const outer = new Zumly({
    ...options,
    mount: '.zumly-canvas',
    views: { home: view('<button class="zoom-me" data-to="room">Open</button>'), room: view('<div id="host"></div>') }
  })
  let inner
  try {
    await outer.init()
    await outer.zoomIn(outer.canvas.querySelector('.zoom-me'))
    const root = outer.canvas.querySelector('#host').attachShadow({ mode: 'open' })
    root.innerHTML = `<style>${styles}</style><div class="zumly-canvas" style="width:400px;height:300px"></div>`
    inner = new Zumly({
      ...options,
      mount: root.querySelector('.zumly-canvas'),
      depthNav: { style: 'rings' },
      views: {
        home: view('<button class="zoom-me" data-to="form">Form</button>'),
        form: view('<input value="abc"><button class="zoom-me" data-to="detail">Details</button>'),
        detail: view('<button>Done</button>')
      }
    })
    await inner.init()
    await inner.zoomIn(root.querySelector('.zoom-me'))
    expect(root.activeElement).toBe(root.querySelector('input'))
    await userEvent.keyboard('{ArrowLeft}')
    expect(inner.getCurrentViewName()).toBe('form')
    expect(outer.getCurrentViewName()).toBe('room')
    const trigger = root.querySelector('[data-to="detail"]')
    await inner.zoomIn(trigger)
    root.querySelector('.z-nav-back').focus()
    await userEvent.keyboard('{ArrowUp}{ArrowUp}')
    expect(root.activeElement.dataset.up).toBe('2')
    await inner.back()
    expect(root.activeElement).toBe(trigger)
  } finally {
    inner?.destroy()
    outer.destroy()
    document.body.replaceChildren()
  }
})
