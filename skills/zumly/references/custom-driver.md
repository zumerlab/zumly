# Writing a custom Zumly transition driver

For Zumly 1.3. The full guide is `docs/DRIVER_API.md` in the package (https://github.com/zumerlab/zumly/blob/main/docs/DRIVER_API.md).

## Do you need one?

The built-in drivers cover CSS, the Web Animations API, Fly (full panels), GSAP, Anime.js and Motion. Set duration, easing, background filters and stagger with `transitions` or per-trigger attributes. Write a driver for custom motion such as a crossfade or to wrap a built-in one.

Use `transitions: { driver: 'fly' }` to zoom between full panels or import `flyDriver` from `zumly` for options such as `flyDriver({ roll: 0, blur: 0 })`. Fly uses the standard stylesheet and skips rasterization, WebGL and background effects. Subscribe with `app.on('transitionProgress', ({ progress, depth }) => ...)` before navigation to synchronize a background or indicator with any driver.

## Contract

```js
new Zumly({ /* … */ transitions: { driver: myDriver, duration: '400ms' } })

function myDriver (spec, onComplete) { /* … */ }
```

Zumly inserts the views, computes every transform and calls the driver. The driver:

1. Handles the three values of `spec.type`: `'zoomIn'`, `'zoomOut'`, `'lateral'`.
2. Leaves the DOM in the final state. The engine does not do it. Use the helpers below; do not write view classes or final transforms by hand.
3. Calls `onComplete()` exactly once. Zumly has a safety timeout for stalled transitions and falls back to the `none` driver on a synchronous exception.
4. Releases animation handles, timers and listeners on completion or abort. Pass `spec.signal` to the finish guard. On `destroy()`, the guard runs cleanup before a replacement instance can reuse the elements.

Under `prefers-reduced-motion: reduce` Zumly uses the `none` driver and does not call yours.

## The spec

| Field | Value |
| --- | --- |
| `type` | `'zoomIn'`, `'zoomOut'` or `'lateral'` |
| `currentView` | The view coming in (zoom-in) or leaving (zoom-out) |
| `previousView` | The parent |
| `lastView` | The grandparent, or `null` |
| `currentStage` | The snapshot: `{ zoomLevel, views: [current, previous, last, …] }` |
| `duration`, `ease` | Strings: `'400ms'`, `'ease-in-out'` (or a library ease name the user chose) |
| `canvas` | The canvas element |
| `reportProgress` | Call `spec.reportProgress?.(p)` with the eased foreground fraction on each update for `transitionProgress`. |
| `trackAnimation` | Alternatively call `spec.trackAnimation?.(animation)` on the primary Web Animation. Older drivers get a duration-based estimate. |
| `signal` | Optional `AbortSignal` that aborts if the instance is destroyed during the transition |

Each entry of `currentStage.views` has `viewName`, `backwardState` and `forwardState`, each `{ origin, transform, duration, ease }`. Zoom-in animates a view from `backwardState.transform` to `forwardState.transform`; zoom-out goes the other way.

For `'lateral'` the spec also has `backView`, `backViewState` and `lastViewState` (`{ transformStart, transformEnd }`), `incomingTransformStart`, `incomingTransformEnd`, `outgoingTransform`, `outgoingTransformEnd`, `slideDeltaX`, `slideDeltaY` and `keepAlive`. Unless you want to animate the slide yourself, hand lateral moves to `runLateralInstant(spec, onComplete)`.

## Helpers

```js
import { /* … */ } from 'zumly/driver-helpers'
```

ESM only. From a script-tag page there is no global for them; use a bundler or an import map.

| Helper | Purpose |
| --- | --- |
| `showViews(...views)` | Make views visible before animating (nulls are skipped) |
| `applyZoomInEndState(view, currentStage)` | Final classes and transform after a zoom-in; call it for current, previous and last |
| `removeViewFromCanvas(view, canvas)` | Remove the view that zoomed out |
| `applyZoomOutPreviousState(view, currentStage.views[1].backwardState)` | Final state of the parent after a zoom-out |
| `applyZoomOutLastState(view, currentStage.views[2].backwardState)` | Final state of the grandparent after a zoom-out |
| `runLateralInstant(spec, onComplete)` | A lateral move with no animation |
| `createFinishGuard(cleanup, timeoutMs, signal)` | Returns `{ finish, extend, safetyTimer }`. Calling `finish`, reaching the deadline or aborting the signal runs cleanup once. `extend(ms)` re-arms the timer. |
| `SAFETY_BUFFER_MS` | 150, the usual margin for the guard |
| `parseDurationMs(d)`, `parseDurationSec(d)` | `'1s'` → `1000` / `1` |
| `cssEasing(ease)` | A CSS timing function as `t => eased`, or `null` for a non-CSS name |
| `readComputedMatrix`, `interpolateMatrix`, `matrixToString`, `parseMatrixString`, `identityMatrix`, `lerp` | Matrix interpolation, for drivers that tween transforms themselves |

## A complete driver

This driver puts each layer in its final position and fades the current view. Lateral navigation uses the built-in instant helper.

```js
import {
  parseDurationMs, showViews, applyZoomInEndState, applyZoomOutPreviousState,
  applyZoomOutLastState, removeViewFromCanvas, runLateralInstant,
  createFinishGuard, SAFETY_BUFFER_MS
} from 'zumly/driver-helpers'

export function fadeDriver (spec, onComplete) {
  const { type, currentView, previousView, lastView, currentStage, canvas } = spec
  if (type === 'lateral') return runLateralInstant(spec, onComplete)

  const ms = parseDurationMs(spec.duration)
  showViews(currentView, previousView, lastView)

  if (type === 'zoomIn') {
    // Put every layer in its final place, then fade the new view in.
    applyZoomInEndState(currentView, currentStage)
    applyZoomInEndState(previousView, currentStage)
    if (lastView) applyZoomInEndState(lastView, currentStage)
    const fade = currentView.animate({ opacity: [0, 1] }, { duration: ms, easing: 'ease' })
    const { finish } = createFinishGuard(() => {
      fade.cancel()
      onComplete()
    }, ms + SAFETY_BUFFER_MS, spec.signal)
    fade.onfinish = finish
    return
  }

  // zoomOut: fade the current view out, then restore the layers behind it.
  const fade = currentView.animate({ opacity: [1, 0] }, { duration: ms, easing: 'ease', fill: 'forwards' })
  const { finish } = createFinishGuard(() => {
    fade.cancel()
    if (!spec.signal?.aborted) {
      removeViewFromCanvas(currentView, canvas)
      applyZoomOutPreviousState(previousView, currentStage.views[1].backwardState)
      if (lastView) applyZoomOutLastState(lastView, currentStage.views[2].backwardState)
    }
    onComplete()
  }, ms + SAFETY_BUFFER_MS, spec.signal)
  fade.onfinish = finish
}
```

## Wrapping a built-in driver

`zumly/drivers` exports the built-in ones as `cssTransition`, `waapiTransition`, `flyTransition`, `noneTransition`, `animeTransition`, `gsapTransition`, `motionTransition`, plus `getDriver(name)` which returns `{ runTransition }`.

```js
import { cssTransition } from 'zumly/drivers'

const logged = (spec, onComplete) => {
  console.time(spec.type)
  cssTransition(spec, () => { console.timeEnd(spec.type); onComplete() })
}
```

## Checking it

Compare the DOM with `driver: 'none'`. After a zoom-in, the canvas has one direct `.is-current-view` with the new `data-view-name`. After zoom-out, the parent is current and the old view is gone. Exercise a sibling move too.

Count calls to the completion callback. A resolved navigation promise alone is insufficient because a busy app can ignore a call and `destroy()` can release a pending promise. Destroy the instance mid-animation, mount a new one on the same canvas, and check that the old animation stops and the new view remains intact.
