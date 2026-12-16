/**
 * Zumly Router Plugin
 *
 * Syncs browser URL hash with Zumly navigation state.
 * Supports browser back (zoom-out, lateral) and hash updates on navigation.
 * Going further (a zoom-in, a move to a sibling) adds a history entry; going
 * back in the app (zoomOut(), back()) rewrites the current one.
 * Forward/deep-linking is intentionally not supported — in a ZUI the zoom
 * origin depends on the trigger element which doesn't exist without context.
 *
 * Usage:
 *   import { ZumlyRouter } from 'zumly'
 *   const app = new Zumly({ ... })
 *   app.use(ZumlyRouter, { separator: '/' })
 *   app.init()
 *
 * Or with <script> tag:
 *   app.use(Zumly.Router)
 *
 * A view reached from a trigger with data params carries them in its segment,
 * so siblings such as data-to="room" data-id="kitchen" stay apart:
 *   #/house/room?id=kitchen
 */
import { viewKey, parseViewKey } from '../view-identity.js'

const DEFAULTS = {
  /** Character used to join view path segments in the hash */
  separator: '/',
  /** Prefix before the path in the hash (e.g. '#/' or '#!') */
  prefix: '/',
}

// The browser serializes a separator such as ">" as "%3E" in location.hash.
function hashPart (text) {
  return new URL('#' + text, window.location.href).hash.slice(1)
}

function segment (name, params, separator) {
  // viewKey already escapes the params. Only the name still needs encoding.
  const key = viewKey(encodeURIComponent(name), params)
  if (separator.startsWith('%')) {
    // Protect occurrences of the encoded separator inside the name or params.
    return key.replaceAll('%25', '%2525').replaceAll(separator, '%25' + separator.slice(1))
  }
  if (/^[.!~*'()_-]$/.test(separator)) {
    return key.replaceAll(separator, '%' + separator.charCodeAt(0).toString(16).toUpperCase())
  }
  return key
}

function parseSegment (key, separator) {
  const { name, params } = parseViewKey(separator.startsWith('%') ? key.replaceAll('%25', '%') : key)
  return { name: decodeURIComponent(name), params }
}

/**
 * Build the hash path from the current Zumly navigation stack.
 * @param {object} instance - Zumly instance
 * @param {string} separator
 * @returns {string} e.g. 'home/dashboard/revenue' or 'house/room?id=kitchen'
 */
function buildPath (instance, separator) {
  const path = []
  for (const snap of instance.storedViews) {
    const current = snap.views && snap.views[0]
    if (current && current.viewName) path.push(segment(current.viewName, current.params, separator))
  }
  return path.join(separator)
}

/**
 * @type {{ install: (instance: object, options?: object) => void }}
 */
export const ZumlyRouter = {
  install (instance, options) {
    const opts = Object.assign({}, DEFAULTS, options)
    const sep = hashPart(opts.separator)
    const prefix = hashPart(opts.prefix)

    let syncing = false // guard against circular updates
    let processing = false
    let pendingTarget = null
    let pendingSkipMotion = false
    let destroyed = false

    // ─── Zumly → Hash sync ──────────────────────────────────

    function setHash (method) {
      if (syncing) return
      const path = buildPath(instance, sep)
      const newHash = '#' + prefix + path
      if (window.location.hash !== newHash) {
        syncing = true
        try {
          window.history[method](null, '', newHash)
        } finally {
          // A rejected write must not disable subsequent navigation.
          syncing = false
        }
      }
    }

    function pushHash () { setHash('pushState') }
    function replaceHash () {
      if (!syncing && readTarget()) setHash('replaceState')
    }
    // back() undoing a move to a sibling leaves a view, as a zoom-out does: it rewrites the
    // current entry instead of adding one, so going back in the app never grows the history.
    function lateralHash (data) { setHash(data && data.isBack ? 'replaceState' : 'pushState') }

    // A zoom-in or a move to a sibling writes its entry as it starts: a browser back during
    // the motion then comes back to the view it left, instead of the entry before it (which
    // can be outside the app). Its end only keeps the hash right.
    instance.on('zoomInStart', pushHash)
    instance.on('lateralStart', lateralHash)
    instance.on('afterZoomIn', replaceHash)
    instance.on('afterLateral', replaceHash)
    instance.on('afterZoomOut', replaceHash)

    // ─── Popstate → Zumly (back only) ───────────────────────

    // A malformed hash or one belonging to another part of the page is
    // left alone, even if it arrived while a transition was in progress.
    function readTarget () {
      const hash = window.location.hash.slice(1)
      if (hash && !hash.startsWith(prefix)) return null
      const keys = hash.slice(prefix.length).split(sep).filter(Boolean)
      if (!keys.length) return []
      if (keys[0] !== segment(instance.storedViews[0]?.views?.[0]?.viewName, null, sep)) return null
      try {
        return keys.every(key => Object.prototype.hasOwnProperty.call(instance.views, parseSegment(key, sep).name))
          ? keys : null
      } catch {
        return null
      }
    }

    async function reconcile () {
      if (processing || destroyed) return
      processing = true
      syncing = true
      try {
        while (pendingTarget && !destroyed) {
          const target = pendingTarget
          pendingTarget = null
          // Browser history can move while a view is loading or animating.
          // Finish that navigation before applying the latest requested path.
          await instance._navigationTask?.promise
          if (destroyed) return
          if (pendingTarget) continue

          // The browser slid the page to this entry (a swipe back in Safari). A zoom on top
          // would bring the view it just left back on screen, so the views only catch up.
          instance._skipMotion = pendingSkipMotion
          let current = buildPath(instance, sep).split(sep).filter(Boolean)
          if (target.join(sep) === current.join(sep)) continue

          if (target.length > current.length) {
            // Forward and cold deep links remain intentionally unsupported.
            window.history.back()
            continue
          }

          while (current.length > target.length && current.length > 1) {
            const depth = current.length
            await instance.zoomOut(current.length - target.length)
            if (destroyed) return
            current = buildPath(instance, sep).split(sep).filter(Boolean)
            if (pendingTarget || current.length >= depth) break
          }
          if (pendingTarget) continue

          if (target.length === current.length && target.length > 0) {
            const lastTarget = target[target.length - 1]
            if (lastTarget !== current[current.length - 1]) {
              const history = instance.lateralHistory || []
              const keyOf = entry => typeof entry === 'object'
                ? segment(entry?.name, entry?.params ?? entry?.entry?.params, sep)
                : segment(entry, null, sep)
              const historyIndex = history.map(keyOf).lastIndexOf(lastTarget)
              // Use the engine's back path when possible, preserving keepAlive
              // nodes and consuming every entry in a multi-step history jump.
              if (historyIndex !== -1) {
                while (instance.lateralHistory.length > historyIndex) {
                  const length = instance.lateralHistory.length
                  await instance.back()
                  if (destroyed || pendingTarget || instance.lateralHistory.length >= length) break
                }
              } else {
                const { name, params } = parseSegment(lastTarget, sep)
                await instance.goTo(name, { mode: 'lateral', props: params ?? undefined })
              }
            }
          }
        }
      } finally {
        instance._skipMotion = false
        syncing = false
        processing = false
      }
      // A navigation of the user's while the back was applied did not write its hash: the
      // hash follows where the view ended up, as a new entry if it went further in.
      if (!destroyed && readTarget()) {
        const path = window.location.hash.slice(1 + prefix.length)
        const now = buildPath(instance, sep)
        setHash(path && now.startsWith(path + sep) ? 'pushState' : 'replaceState')
      }
    }

    function onPopState (event) {
      if (destroyed) return
      pendingTarget = readTarget()
      if (!pendingTarget) return
      pendingSkipMotion = !!event.hasUAVisualTransition
      void reconcile()
    }

    window.addEventListener('popstate', onPopState)

    // ─── Set initial hash ────────────────────────────────────

    setHash('replaceState')

    // ─── Cleanup on destroy ──────────────────────────────────

    instance.on('destroy', function () {
      destroyed = true
      pendingTarget = null
      instance.off('zoomInStart', pushHash)
      instance.off('lateralStart', lateralHash)
      instance.off('afterZoomIn', replaceHash)
      instance.off('afterLateral', replaceHash)
      instance.off('afterZoomOut', replaceHash)
      window.removeEventListener('popstate', onPopState)
    })
  }
}
