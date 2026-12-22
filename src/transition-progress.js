import { cssEasing, parseDurationMs } from './drivers/driver-helpers.js'

const clamp = p => Math.max(0, Math.min(1, p))

export function normalizedOrigin (rect, canvas) {
  return {
    x: canvas.width ? clamp((rect.x + rect.width / 2 - canvas.x) / canvas.width) : 0.5,
    y: canvas.height ? clamp((rect.y + rect.height / 2 - canvas.y) / canvas.height) : 0.5
  }
}

/**
 * One progress stream per navigation. Track the foreground layer, even
 * when a stagger leaves the layers behind it moving a little longer.
 * No tracker, style reads or polling without a subscriber.
 */
export function transitionProgress (app, spec, source = 'driver') {
  if (!app._hooks.transitionProgress?.length) return
  const { type, currentStage, currentView, previousView } = spec
  const out = type === 'zoomOut'
  const lateral = type === 'lateral'
  const fromDepth = out ? app.storedViews.length - 1 : currentStage.zoomLevel - (lateral ? 0 : 1)
  const toDepth = currentStage.zoomLevel - (out ? 1 : 0)
  const from = (out ? spec.outgoingLeaf || currentView : previousView).dataset.viewName
  const to = (out ? previousView : currentView).dataset.viewName
  const origin = lateral ? null : { ...currentStage.origin }
  const direction = lateral ? Math.sign(-spec.slideDeltaX || -spec.slideDeltaY || 1) : out ? -1 : 1
  const info = { type, from, to, fromDepth, toDepth, direction, origin, source }
  let raf = 0
  let closed = false
  let last = 0
  let claimed = false

  function emit (phase, progress) {
    last = progress
    app._emit('transitionProgress', { ...info, phase, progress, depth: fromDepth + (toDepth - fromDepth) * progress })
  }
  function stop () {
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }
  function move (value) {
    if (closed || app._destroyed || !Number.isFinite(value)) return
    const p = clamp(value)
    if (p !== last) emit('move', p)
  }
  function poll (read) {
    stop()
    function tick (now) {
      if (closed || app._destroyed || !app._hooks.transitionProgress?.length) return
      const t = read(now)
      if (t < 1 && !closed && !app._destroyed) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
  }
  function finish (commit = true) {
    if (closed) return
    closed = true
    stop()
    if (!app._destroyed) emit(commit ? 'end' : 'cancel', commit ? 1 : 0)
  }
  // Native effects expose a playback clock. Read time instead of measuring
  // transforms (CSS animation timing functions live on the keyframes).
  function trackAnimation (animation, start = 0, end = 1, ease = spec.ease) {
    if (!animation || closed) return
    claimed = true
    const duration = Number(animation.effect?.getTiming?.()?.duration) || parseDurationMs(spec.duration)
    const curve = cssEasing(ease) || (p => p)
    if (duration > 0) poll(() => {
      const t = clamp(Number(animation.currentTime) / duration)
      if (t < 1) move(start + (end - start) * curve(t))
      return t
    })
  }
  function reportProgress (progress) {
    if (!Number.isFinite(progress)) return
    claimed = true
    stop()
    move(progress)
  }
  // Old custom drivers only know about done(). Estimate until the driver
  // supplies a clock or a value, and leave the terminal event to done().
  function fallback () {
    if (claimed || closed || app._destroyed) return
    const duration = parseDurationMs(spec.duration)
    const curve = cssEasing(spec.ease) || (p => p)
    const start = performance.now()
    if (duration > 0) poll(now => {
      const t = clamp((now - start) / duration)
      if (t < 1) move(curve(t))
      return t
    })
  }
  emit('start', 0)
  return { reportProgress, trackAnimation, fallback, finish, stop }
}
