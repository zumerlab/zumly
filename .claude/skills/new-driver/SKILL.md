---
name: new-driver
description: Build and test a custom Zumly transition driver, including cancellation, lateral navigation and DOM cleanup.
user-invocable: true
argument-hint: "[animation-library]"
---

# Create a Zumly transition driver

Start with the [shared Zumly skill](https://github.com/zumerlab/zumly/blob/main/skills/zumly/SKILL.md) and its
[custom driver reference](https://github.com/zumerlab/zumly/blob/main/skills/zumly/references/custom-driver.md).
Check the installed version. For Zumly 1.3, see `TransitionSpec` and `DriverFunction`
in [the public types](https://github.com/zumerlab/zumly/blob/main/types/zumly.d.ts) and the [driver API](https://github.com/zumerlab/zumly/blob/main/docs/DRIVER_API.md).

## Choose what to customize

Inspect the existing transitions and the requested effect. Use `transitions` for
duration, easing, layer stagger and background filters. Built-ins include `'css'`
(default), `'waapi'` and `'none'`. For bundled libraries use `gsapDriver(gsap)`,
`animeDriver(anime)` or `motionDriver({ animate })` from `zumly`.

For a new effect, pass a function as `transitions.driver`. Delegate unchanged
directions to a built-in. The `zumly/drivers` and `zumly/driver-helpers` subpaths
are ESM imports. Zumly selects `none` automatically for reduced motion.

## Respect the transition contract

- Call `onComplete()` **exactly once**. Returning a promise alone leaves navigation
  locked. Settle on success, cancellation, startup failure and timeout.
- Check `spec.signal?.aborted` before starting. Supply `spec.signal` as the third
  argument to `createFinishGuard`. Its cleanup can run synchronously. Cancel work
  you own, remove listeners and stop scheduled frames. Avoid delayed DOM writes
  after abort. With CSS events, filter by target and property or animation name.
- For `zoomIn`, `currentView` enters. For `zoomOut`, it leaves. The other layers are
  `previousView` and optional `lastView`. Use each layer's origin and transform
  in `currentStage.views`, from `backwardState` to `forwardState` on entry and
  in reverse on exit. Include the longest stagger delay in the guard timeout.
- For `lateral`, current and previous represent incoming and outgoing siblings.
  Use the supplied lateral transforms or delegate. `runLateralInstant` handles
  the unanimated swap and honors `keepAlive`.
- Finalize classes, transforms and disposal with the helpers or `noneTransition`.
  Removing a node manually can skip view cleanup. See the shared reference for
  a crossfade and the individual end-state helpers.

## Example of a custom entry

This driver reveals the incoming view with a circular clip. It delegates zoom-out
and sibling slides to CSS. `noneTransition` puts all layers in their final positions
before the reveal, so its callback starts the effect. Only the guard releases the
navigation lock once the effect has started.

```js
import { cssTransition, noneTransition } from 'zumly/drivers'
import { createFinishGuard, parseDurationMs, SAFETY_BUFFER_MS } from 'zumly/driver-helpers'

export function revealDriver (spec, onComplete) {
  const { type, signal, currentView, previousView, currentStage } = spec
  if (signal?.aborted || !currentView || !previousView || !currentStage) {
    return onComplete()
  }
  const ms = parseDurationMs(spec.duration)
  if (!ms) return noneTransition(spec, onComplete)
  if (type !== 'zoomIn') return cssTransition(spec, onComplete)
  if (!currentView.animate) return noneTransition(spec, onComplete)

  noneTransition(spec, () => {
    let animation
    const { finish } = createFinishGuard(() => {
      try {
        animation?.cancel()
      } finally {
        onComplete()
      }
    }, ms + SAFETY_BUFFER_MS, signal)
    if (signal?.aborted) return

    try {
      animation = currentView.animate(
        { clipPath: ['circle(0%)', 'circle(100%)'] },
        { duration: ms, easing: spec.ease }
      )
      animation.finished.then(finish, finish)
    } catch {
      finish()
    }
  })
}
```

## Exercise the driver in a browser

Use a sized, positioned host with `<div class="zumly-canvas" id="app"></div>`.
Size the views with `#app > .z-view { width: 100%; height: 100%; }`. Save the
driver as `reveal.js`. Await navigation instead of sleeping between calls.

```js
import Zumly from 'zumly'
import 'zumly/style.css'
import { revealDriver } from './reveal.js'

const app = new Zumly({
  mount: '#app',
  initialView: 'home',
  views: {
    home: `<div class="z-view">
      <button type="button" class="zoom-me" data-to="a">A</button>
      <button type="button" class="zoom-me" data-to="b">B</button>
    </div>`,
    a: '<div class="z-view">A</div>',
    b: '<div class="z-view">B</div>'
  },
  transitions: { driver: revealDriver, duration: '300ms' }
})

try {
  await app.init()
  await app.zoomIn(document.querySelector('#app [data-to="a"]'))
  await app.goTo('b', { mode: 'lateral' })
  await app.back()
  await app.zoomOut()
  if (app.getCurrentViewName() !== 'home') throw new Error('Expected home')
} finally {
  app.destroy()
}
```

Also cover three depth layers, zero duration, reduced motion and kept siblings.
Simulate a rejected or stalled animation and destroy during a transition. Assert
one completion per invocation, no orphaned effects or listeners, and correct
focus and active view after ordinary navigation.
