import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Zumly } from '../src/zumly.js'
import { noneTransition, animeDriver, gsapDriver, motionDriver } from '../src/drivers/index.js'
import '../src/style.css'

let app, canvas, events
const view = (name, next) => `<div class="z-view" style="width:400px;height:300px">${name}
  <button class="zoom-me" data-to="${next}" style="position:absolute;left:30px;top:30px;width:40px;height:30px">Go</button>
</div>`
const views = { home: view('home', 'a'), a: view('a', 'c'), b: view('b', 'c'), c: view('c', 'd'), d: view('d', 'e'), e: '<div class="z-view" style="width:400px;height:300px">end</div>' }
const enter = () => app.zoomIn(canvas.querySelector('.is-current-view button'))
const phases = () => events.map(e => e.phase)

beforeEach(() => {
  document.body.innerHTML = '<div class="zumly-canvas" style="left:42px;top:9px;width:400px;height:300px"></div>'
  canvas = document.body.firstChild
  events = []
})
afterEach(() => {
  app?.destroy()
  vi.restoreAllMocks()
  document.body.replaceChildren()
})

async function start (driver, duration = 140, listen = true) {
  app = new Zumly({ mount: canvas, views, initialView: 'home', gestures: true, depthNav: false,
    transitions: { driver, duration, ease: 'linear' } })
  if (listen) app.on('transitionProgress', e => events.push(e))
  await app.init()
}

describe('transitionProgress', () => {
  for (const driver of ['css', 'waapi']) {
    it(driver + ' tracks the primary clock, sibling and reverse', async () => {
      await start(driver, 200)
      await enter()
      expect(events[0]).toMatchObject({ phase: 'start', from: 'home', to: 'a', fromDepth: 0, toDepth: 1, depth: 0, progress: 0, type: 'zoomIn', origin: { x: 0.125, y: 0.15 } })
      expect(events.some(e => e.depth > 0 && e.depth < 1)).toBe(true)
      expect(events.at(-1)).toMatchObject({ phase: 'end', progress: 1, depth: 1 })
      events = []
      await app.goTo('b', { mode: 'lateral' })
      expect(events[0]).toMatchObject({ type: 'lateral', from: 'a', to: 'b', origin: null })
      expect(events.every(e => e.depth === 1)).toBe(true)
      events = []
      await app.zoomOut()
      expect(events[0]).toMatchObject({ from: 'b', to: 'home', type: 'zoomOut', fromDepth: 1, toDepth: 0 })
      expect(events.at(-1)).toMatchObject({ phase: 'end', depth: 0 })
      expect(phases().filter(p => p === 'end')).toHaveLength(1)
      expect(canvas.querySelectorAll('.z-view')).toHaveLength(1)
    })
  }

  it('none and reduced motion emit only endpoints', async () => {
    await start('none')
    await enter()
    expect(phases()).toEqual(['start', 'end'])
    app.destroy()
    events = []
    await start('waapi')
    vi.spyOn(app, '_prefersReducedMotion').mockReturnValue(true)
    await enter()
    expect(phases()).toEqual(['start', 'end'])
  })

  it('does not attach progress machinery without subscribers', async () => {
    let observed
    await start((spec, done) => { observed = spec; noneTransition(spec, done) }, 100, false)
    await enter()
    expect(observed.reportProgress).toBeUndefined()
    expect(observed.trackAnimation).toBeUndefined()
  })

  it('uses explicit custom progress, ignores invalid and late values, finishes once', async () => {
    await start((spec, done) => {
      spec.reportProgress(0.345)
      spec.reportProgress(NaN)
      noneTransition(spec, done)
      spec.reportProgress(0.7)
      done()
    })
    await enter()
    expect(events.map(e => e.progress)).toEqual([0, 0.345, 1])
  })

  it('supplies a clock for asynchronous legacy drivers', async () => {
    await start((spec, done) => setTimeout(() => noneTransition(spec, done), 190), 200)
    await enter()
    expect(phases()).toContain('move')
    expect(phases().at(-1)).toBe('end')
  })

  it('tracks library drivers from the actual tween', async () => {
    const drivers = [
      motionDriver({ animate: (_, __, options) => { options.onUpdate(0.37); return Promise.resolve() } }),
      animeDriver({ animate (state, options) { state.value = 0.37; options.onUpdate(); options.onComplete() } }),
      gsapDriver({ timeline (opts) {
        let update
        return {
          eventCallback: (name, fn) => { update = fn },
          getChildren: () => [{ ratio: 0.37 }],
          to () { queueMicrotask(() => { update(); opts.onComplete() }) }
        }
      } })
    ]
    for (const driver of drivers) {
      events = []
      await start(driver)
      await enter()
      expect(events.find(e => e.phase === 'move').progress).toBeCloseTo(0.37)
      expect(phases().at(-1)).toBe('end')
      app.destroy()
    }
  })
})
