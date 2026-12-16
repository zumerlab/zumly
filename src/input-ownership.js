import { isEditable, isNativeControl } from './view-accessibility.js'

// A local widget owns its continuous input. Explicit Zumly triggers inside
// the widget can still open a view with a click, a tap or the keyboard.
const LOCAL = '[data-z-interactive], [data-orbit-interactive], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]'

function isControl (el) {
  return isNativeControl(el) || isEditable(el) || el.matches?.('label, [role="button"], [role="link"], ' + LOCAL)
}

export function isLocalInput (target, canvas) {
  const owner = target?.closest?.(LOCAL)
  return !!owner && canvas.contains(owner)
}

export function fromNestedWidget (event, canvas) {
  // Outside an open shadow root the target is the host. Inspect the path
  // up to that host for a control or canvas that owns the event.
  for (const node of event.composedPath?.() ?? []) {
    if (node === event.target) break
    if (node.classList?.contains('zumly-canvas') || isControl(node)) return true
  }
  const owner = event.target?.closest?.('.zumly-canvas')
  return !!owner && owner !== canvas
}

// Touch lists can include contacts from elsewhere on the page.
export function ownsPinch (event, canvas) {
  return Array.from(event.touches).every(touch => {
    const target = touch.target ?? event.target
    return canvas.contains(target) && !fromNestedWidget(touch, canvas) &&
      !isLocalInput(target, canvas) && !isEditable(target)
  })
}

export function modifiedLink (event) {
  return (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) &&
    !!event.target?.closest?.('a[href]')
}

// A checkbox, link or editor inside a zoomable card keeps its own action.
// A native button can itself be the trigger, so check the trigger first.
export function activationTrigger (target, canvas) {
  const trigger = target.closest?.('.zoom-me[data-to]')
  if (!trigger || !canvas.contains(trigger)) return null
  for (let el = target; el && el !== trigger; el = el.parentElement) {
    if (isControl(el)) return null
  }
  return trigger
}
