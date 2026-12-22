import { createFinishGuard, parseDurationMs, showViews, SAFETY_BUFFER_MS } from './driver-helpers.js'
import { runTransition as instant } from './none-transition.js'

// Shared with the separately imported zumly/drivers entry point.
export const flyOptions = Symbol.for('zumly.flyOptions')

const clamp = t => Math.max(0, Math.min(1, t))
const smooth = t => clamp(t) ** 2 * (3 - 2 * clamp(t))

/** Both timed flights and scrubbed returns use the same reversible path. */
export function flyFrames (spec, options, start = 0, end = 1) {
  const { grow, seed, blur, roll, perspective } = options
  const { type, canvas, currentStage } = spec
  const { x, y } = options.origin || currentStage.origin || { x: 0.5, y: 0.5 }
  const width = canvas.clientWidth
  const dx = (x - 0.5) * width
  const dy = (y - 0.5) * canvas.clientHeight
  const direction = Math.sign(-spec.slideDeltaX || -spec.slideDeltaY || 1)
  const zoom = Math.min(3, (grow - 1) * (spec.levels || 1))
  const frames = [[], []]
  function pose (offset, scale, opacity, radius) {
    const transform = `translate3d(${dx * offset}px, ${dy * offset}px, 0) scale(${scale})`
    return blur ? { transform, opacity, filter: `blur(${radius * blur}px)` } : { transform, opacity }
  }
  for (let i = 0; i <= 48; i++) {
    const p = start + (end - start) * (i / 48)
    if (type === 'lateral') {
      for (let j = 0; j < 2; j++) {
        const s = direction * (1 - j - p)
        const bank = direction * Math.sin(p * Math.PI) * roll
        frames[j].push({
          transform: `perspective(${perspective}px) translate3d(${s * width * 0.88}px, 0, ${-Math.abs(s) * perspective * 0.36}px) rotateY(${-s * 42}deg) rotateZ(${bank}deg)`,
          opacity: 1 - smooth(Math.abs(s))
        })
      }
    } else {
      const f = type === 'zoomOut' ? 1 - p : p
      frames[0].push(pose(1 - f, seed + (1 - seed) * f, smooth((f - 0.28) / 0.72), 1 - f))
      frames[1].push(pose(-zoom * f, 1 + zoom * f, 1 - smooth(f / 0.52), f))
    }
  }
  return frames
}

export function flyDriver ({ grow = 2.6, seed = 0.38, blur = 0, roll = 3, perspective = 1200, origin } = {}) {
  const options = { grow, seed, blur, roll, perspective }
  if (!Object.values(options).every(Number.isFinite) || grow < 1 || seed <= 0 || seed > 1 || blur < 0 || perspective <= 0) {
    throw new RangeError('Invalid Fly scale, blur, roll or perspective.')
  }
  if (origin !== undefined) {
    if (![origin?.x, origin?.y].every(v => Number.isFinite(v) && v >= 0 && v <= 1)) {
      throw new RangeError('Fly origin must have x and y between 0 and 1.')
    }
    options.origin = { x: origin.x, y: origin.y }
  }
  function fly (spec, done) {
    const { currentView, previousView, currentStage, signal } = spec
    if (signal?.aborted || !currentView || !previousView || !currentStage) return done()
    const duration = parseDurationMs(spec.duration)
    const front = spec.outgoingLeaf || currentView
    if (!duration || !front.animate || !previousView.animate) return instant(spec, done)
    const frames = flyFrames({ ...spec, canvas: spec.canvas || currentView.parentElement }, options)
    const panels = [front, previousView]
    const animations = []
    const { finish } = createFinishGuard(() => {
      for (const animation of animations) animation.cancel()
      for (const panel of panels) panel.classList.remove('z-flying')
      if (front !== currentView) currentView.classList.remove('z-fly-skip')
      if (signal?.aborted) done()
      else instant(spec, done)
    }, duration + SAFETY_BUFFER_MS, signal)
    try {
      showViews(...panels)
      if (front !== currentView) currentView.classList.add('z-fly-skip')
      for (const [i, panel] of panels.entries()) {
        panel.classList.add('z-flying')
        const animation = panel.animate(frames[i], { duration, fill: 'both', easing: spec.ease || 'ease-in-out' })
        animations.push(animation)
        animation.finished.then(finish, finish)
      }
      spec.trackAnimation?.(animations[0])
    } catch {
      finish()
    }
  }
  fly[flyOptions] = options
  return fly
}

export const runTransition = flyDriver()
