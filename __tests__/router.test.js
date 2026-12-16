/**
 * Tests for the hash router plugin (src/plugins/router.js).
 */
import { describe, it, expect, beforeEach, afterAll, vi } from 'vitest'
import { Zumly } from '../src/zumly.js'
import { ZumlyRouter } from '../src/plugins/router.js'
import { getDriver } from '../src/drivers/index.js'

const homeView = '<div class="z-view"><span class="zoom-me" data-to="detail">Go</span><span class="zoom-me" data-to="other">Other</span></div>'
const detailView = '<div class="z-view"><p>Detail</p></div>'
const otherView = '<div class="z-view"><p>Other</p></div>'

function createApp (opts = {}) {
  return new Zumly({
    mount: '.canvas',
    initialView: 'home',
    views: { home: homeView, detail: detailView, other: otherView },
    transitions: { driver: 'none', duration: '0s' },
    ...opts,
  })
}

describe('ZumlyRouter plugin', () => {
  // WebKit limits history writes across the test runner's frames. The router
  // sets its own starting URL. Only the installation tests need an empty hash.
  const initialURL = window.location.href
  const initialState = window.history.state

  beforeEach(() => {
    document.body.innerHTML = '<div class="canvas zumly-canvas"></div>'
  })

  afterAll(() => {
    window.history.replaceState(initialState, '', initialURL)
  })

  it('sets the initial hash on init()', async () => {
    if (window.location.hash) window.history.replaceState(null, '', '#')
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    expect(window.location.hash).toBe('#/home')
    app.destroy()
  })

  it('pushes the path on zoom-in and rewrites it on zoom-out', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()

    await app.zoomTo('detail')
    expect(window.location.hash).toBe('#/home/detail')

    app.zoomOut()
    expect(window.location.hash).toBe('#/home')
    app.destroy()
  })

  it('resumes syncing after the browser temporarily rejects history writes', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    const reject = () => { throw new DOMException('History write limit', 'SecurityError') }
    const push = vi.spyOn(window.history, 'pushState').mockImplementationOnce(reject)
    const replace = vi.spyOn(window.history, 'replaceState').mockImplementationOnce(reject)
    try {
      await app.zoomTo('detail')
      expect(push).toHaveBeenCalled()
      expect(window.location.hash).toBe('#/home')
      await app.zoomTo('other')
      expect(window.location.hash).toBe('#/home/detail/other')
    } finally {
      push.mockRestore()
      replace.mockRestore()
      app.destroy()
    }
  })

  it('updates the hash on lateral navigation', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    await app.zoomTo('detail')

    await app.goTo('other', { mode: 'lateral' })
    expect(window.location.hash).toBe('#/home/other')
    app.destroy()
  })

  it('honors custom separator and prefix', async () => {
    const app = createApp()
    app.use(ZumlyRouter, { separator: '.', prefix: '!' })
    await app.init()
    await app.zoomTo('detail')
    expect(window.location.hash).toBe('#!home.detail')
    app.destroy()
  })

  it('returns to a sibling with an encoded name and params on browser back', async () => {
    const name = 'habitación A/B'
    const app = createApp({
      initialView: 'menú',
      views: { menú: homeView.replace('detail', name), [name]: detailView, other: otherView },
    })
    app.use(ZumlyRouter)
    await app.init()
    try {
      const params = { id: 'café/%2F?x=1&y=2' }
      await app.zoomTo(name, { props: params })
      const hash = '#/men%C3%BA/habitaci%C3%B3n%20A%2FB?id=caf%C3%A9%2F%252F%3Fx%3D1%26y%3D2'
      expect(window.location.hash).toBe(hash)
      await app.goTo('other', { mode: 'lateral' })
      window.history.back()
      await vi.waitFor(() => expect(app.getCurrentViewName()).toBe(name))
      expect(window.location.hash).toBe(hash)
      expect(app.getViewStack()[1]).toMatchObject({ name, params })
      expect(app.lateralHistory).toHaveLength(0)
    } finally { app.destroy() }
  })

  it('recognizes a separator escaped by the browser, including inside params', async () => {
    const app = createApp()
    app.use(ZumlyRouter, { prefix: '!', separator: '>' })
    await app.init()
    try {
      await app.zoomTo('detail', { props: { id: '1>0' } })
      const hash = window.location.hash
      expect(hash).toMatch(/^#!home%3Edetail\?id=/)
      await app.zoomTo('other')
      window.history.back()
      await vi.waitFor(() => expect(app.getCurrentViewName()).toBe('detail'))
      expect(window.location.hash).toBe(hash)
      expect(app.getViewStack()[1].params).toEqual({ id: '1>0' })
    } finally { app.destroy() }
  })

  it('leaves an unrelated hash alone when a browser back finishes', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    await app.zoomTo('detail')
    const pending = []
    const none = getDriver('none')
    app.transitionDriver = {
      runTransition (spec, complete) { pending.push(() => none.runTransition(spec, complete)) },
    }
    try {
      window.history.back()
      await vi.waitFor(() => expect(pending).toHaveLength(1))
      window.history.replaceState(null, '', '#settings')
      window.dispatchEvent(new PopStateEvent('popstate'))
      pending.shift()()
      await vi.waitFor(() => expect(app.getCurrentViewName()).toBe('home'))
      expect(window.location.hash).toBe('#settings')
    } finally { app.destroy() }
  })

  it('ignores a malformed escape even when a view has that literal name', async () => {
    const app = createApp({
      views: { home: homeView, detail: detailView, other: otherView, 'bad%': detailView },
    })
    app.use(ZumlyRouter)
    await app.init()
    try {
      await app.zoomTo('detail')
      window.history.replaceState(null, '', '#/home/bad%')
      window.dispatchEvent(new PopStateEvent('popstate'))
      await Promise.resolve()
      await app._navigationTask?.promise
      expect(app.getCurrentViewName()).toBe('detail')
      expect(window.location.hash).toBe('#/home/bad%')
    } finally { app.destroy() }
  })

  it('stops updating the hash after destroy()', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    await app.zoomTo('detail')
    app.destroy()

    window.history.replaceState(null, '', '#/somewhere-else')
    // A second instance without the router must not touch the hash
    document.body.innerHTML = '<div class="canvas zumly-canvas"></div>'
    const app2 = createApp()
    await app2.init()
    await app2.zoomTo('detail')
    expect(window.location.hash).toBe('#/somewhere-else')
    app2.destroy()
  })

  it('installs immediately when used after init()', async () => {
    if (window.location.hash) window.history.replaceState(null, '', '#')
    const app = createApp()
    await app.init()
    app.use(ZumlyRouter)
    expect(window.location.hash).toBe('#/home')
    app.destroy()
  })

  it('climbs a history jump in one zoom-out without rewriting browser history', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    await app.zoomTo('detail')
    await app.zoomTo('other')
    const pending = []
    const none = getDriver('none')
    app.transitionDriver = {
      runTransition (spec, complete) { pending.push(() => none.runTransition(spec, complete)) },
    }
    window.history.replaceState(null, '', '#/home')
    const push = vi.spyOn(window.history, 'pushState')
    const replace = vi.spyOn(window.history, 'replaceState')
    try {
      window.dispatchEvent(new PopStateEvent('popstate'))
      await vi.waitFor(() => expect(pending).toHaveLength(1))
      expect(app.getCurrentViewName()).toBe('other')
      pending.shift()()
      await vi.waitFor(() => expect(app.getCurrentViewName()).toBe('home'))
      expect(pending).toHaveLength(0)
      expect(app.getZoomLevel()).toBe(1)
      expect(push).not.toHaveBeenCalled()
      expect(replace).not.toHaveBeenCalled()
    } finally {
      push.mockRestore(); replace.mockRestore(); app.destroy()
    }
  })

  it('does not zoom over a back the browser already animated', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    await app.zoomTo('detail')
    await app.zoomTo('other')
    const runTransition = vi.fn((spec, complete) => complete())
    app.transitionDriver = { runTransition }
    const popstate = (hash, hasUAVisualTransition) => {
      window.history.replaceState(null, '', hash)
      const event = new PopStateEvent('popstate')
      Object.defineProperty(event, 'hasUAVisualTransition', { value: hasUAVisualTransition })
      window.dispatchEvent(event)
    }

    popstate('#/home/detail', true)
    await vi.waitFor(() => expect(app.getCurrentViewName()).toBe('detail'))
    expect(runTransition).not.toHaveBeenCalled()

    // The next back, from the toolbar button of a browser that does not animate it, zooms.
    popstate('#/home', false)
    await vi.waitFor(() => expect(app.getCurrentViewName()).toBe('home'))
    expect(runTransition).toHaveBeenCalledTimes(1)
    app.destroy()
  })

  it('skips a zoom of several levels when the browser animated the back', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    await app.zoomTo('detail')
    await app.zoomTo('other')
    const runTransition = vi.fn((spec, complete) => complete())
    app.transitionDriver = { runTransition }
    window.history.replaceState(null, '', '#/home')
    const event = new PopStateEvent('popstate')
    Object.defineProperty(event, 'hasUAVisualTransition', { value: true })
    window.dispatchEvent(event)
    await vi.waitFor(() => expect(app.getCurrentViewName()).toBe('home'))
    expect(runTransition).not.toHaveBeenCalled()
    app.destroy()
  })

  it('skips the move between siblings when the browser animated the back', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    await app.zoomTo('detail')
    await app.goTo('other', { mode: 'lateral' })
    const runTransition = vi.fn((spec, complete) => complete())
    app.transitionDriver = { runTransition }
    window.history.replaceState(null, '', '#/home/detail')
    const event = new PopStateEvent('popstate')
    Object.defineProperty(event, 'hasUAVisualTransition', { value: true })
    window.dispatchEvent(event)
    await vi.waitFor(() => expect(app.getCurrentViewName()).toBe('detail'))
    expect(runTransition).not.toHaveBeenCalled()
    app.destroy()
  })

  it('writes the entry as a zoom-in or a sibling starts, so a back during the motion comes back', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    const pending = []
    const none = getDriver('none')
    app.transitionDriver = {
      runTransition (spec, complete) { pending.push(() => none.runTransition(spec, complete)) },
    }
    try {
      const navigation = app.zoomTo('detail')
      await vi.waitFor(() => expect(pending).toHaveLength(1))
      expect(window.location.hash).toBe('#/home/detail')
      // A browser back while it moves: Chrome delivers it later, onto the entry just written.
      const popped = new Promise(resolve => window.addEventListener('popstate', resolve, { once: true }))
      window.history.back()
      await popped
      expect(window.location.hash).toBe('#/home')
      pending.shift()()
      await navigation
      await vi.waitFor(() => expect(pending).toHaveLength(1))
      pending.shift()()
      await vi.waitFor(() => expect(app.getCurrentViewName()).toBe('home'))
      expect(window.location.hash).toBe('#/home')

      const detail = app.zoomTo('detail')
      await vi.waitFor(() => expect(pending).toHaveLength(1))
      pending.shift()()
      await detail
      const lateral = app.goTo('other', { mode: 'lateral' })
      await vi.waitFor(() => expect(pending).toHaveLength(1))
      expect(window.location.hash).toBe('#/home/other')
      pending.shift()()
      await lateral
    } finally { app.destroy() }
  })

  it('waits for a running navigation and consumes the latest popstate target', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    await app.zoomTo('detail')
    const pending = []
    const none = getDriver('none')
    app.transitionDriver = {
      runTransition (spec, complete) { pending.push(() => none.runTransition(spec, complete)) },
    }
    try {
      const navigation = app.zoomTo('other')
      await vi.waitFor(() => expect(pending).toHaveLength(1))
      window.history.replaceState(null, '', '#/home/detail')
      window.dispatchEvent(new PopStateEvent('popstate'))
      window.history.replaceState(null, '', '#/home')
      window.dispatchEvent(new PopStateEvent('popstate'))
      pending.shift()()
      await navigation
      await vi.waitFor(() => expect(pending).toHaveLength(1))
      pending.shift()()
      await vi.waitFor(() => expect(app.getCurrentViewName()).toBe('home'))
      expect(window.location.hash).toBe('#/home')
    } finally { app.destroy() }
  })

  it('uses lateral back history without creating a forward entry', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    await app.zoomTo('detail')
    await app.goTo('other', { mode: 'lateral' })
    try {
      window.history.replaceState(null, '', '#/home/detail')
      window.dispatchEvent(new PopStateEvent('popstate'))
      await vi.waitFor(() => expect(app.getCurrentViewName()).toBe('detail'))
      expect(app.lateralHistory).toHaveLength(0)
      expect(window.location.hash).toBe('#/home/detail')
    } finally { app.destroy() }
  })

  it('back() undoing a lateral move rewrites the entry instead of adding one', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    await app.zoomTo('detail')
    await app.goTo('other', { mode: 'lateral' })
    const length = window.history.length
    const push = vi.spyOn(window.history, 'pushState')
    try {
      await app.back()
      expect(app.getCurrentViewName()).toBe('detail')
      expect(window.location.hash).toBe('#/home/detail')
      expect(push).not.toHaveBeenCalled()
      expect(window.history.length).toBe(length)

      // A move forward to a sibling still adds its entry.
      await app.goTo('other', { mode: 'lateral' })
      expect(push).toHaveBeenCalledTimes(1)
      expect(window.location.hash).toBe('#/home/other')
    } finally { push.mockRestore(); app.destroy() }
  })

  it('browser back still works after back() undid a lateral move, without looping', async () => {
    const app = createApp()
    app.use(ZumlyRouter)
    await app.init()
    await app.zoomTo('detail')
    await app.goTo('other', { mode: 'lateral' })
    await app.back()
    const browserBack = async () => {
      const popped = new Promise(resolve => window.addEventListener('popstate', resolve, { once: true }))
      window.history.back()
      await popped
      await app._navigationTask?.promise
    }
    const changes = []
    app.on('viewChanged', ({ type, viewName }) => changes.push(`${type}:${viewName}`))
    try {
      // The entry back() rewrote and the one below it both say detail: the view stays.
      await browserBack()
      expect(window.location.hash).toBe('#/home/detail')
      expect(app.getCurrentViewName()).toBe('detail')
      await browserBack()
      await vi.waitFor(() => expect(app.getCurrentViewName()).toBe('home'))
      expect(window.location.hash).toBe('#/home')
      expect(changes).toEqual(['zoomOut:home'])
      expect(app.lateralHistory).toHaveLength(0)
    } finally { app.destroy() }
  })

  it('consumes multiple lateral entries when browser history skips siblings', async () => {
    const app = createApp({ views: { home: homeView, detail: detailView, other: otherView, third: '<div class="z-view">Third</div>' } })
    app.use(ZumlyRouter)
    await app.init()
    await app.zoomTo('detail')
    await app.goTo('other', { mode: 'lateral' })
    await app.goTo('third', { mode: 'lateral' })
    try {
      window.history.replaceState(null, '', '#/home/detail')
      window.dispatchEvent(new PopStateEvent('popstate'))
      await vi.waitFor(() => expect(app.getCurrentViewName()).toBe('detail'))
      expect(app.lateralHistory).toHaveLength(0)
      expect(window.location.hash).toBe('#/home/detail')
    } finally { app.destroy() }
  })
})
