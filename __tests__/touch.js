export function dispatchTouch (target, type, points) {
  const contacts = points.map(([x, y, origin = target], identifier) => ({ identifier, target: origin, screenX: x, screenY: y, clientX: x, clientY: y }))
  const options = { bubbles: true, cancelable: true }
  const lists = changedTouches => {
    const touches = type === 'touchend' ? [] : changedTouches
    return { touches, targetTouches: touches, changedTouches }
  }
  let event
  try {
    event = new TouchEvent(type, { ...options, ...lists(contacts.map(point => new Touch(point))) })
  } catch {
    // Some desktop engines omit Touch or expose a non-constructible TouchEvent.
    event = Object.assign(new Event(type, options), lists(contacts))
  }
  target.dispatchEvent(event)
  return event
}
