---
name: zumly-guide
description: >
  Design Zumly apps with trigger-based zoom, sibling navigation, accessible
  views, framework lifecycles, mixed gestures and Orbit integration.
user-invocable: false
---

# Zumly application guide

Start with the [shared Zumly skill](https://github.com/zumerlab/zumly/blob/main/skills/zumly/SKILL.md) for setup and
API conventions. These patterns target Zumly 1.3. For custom motion, see the
[driver reference](https://github.com/zumerlab/zumly/blob/main/skills/zumly/references/custom-driver.md).

## Choose depth or lateral navigation

Use depth for an overview and its details, such as a house, a room and a
thermostat. Move laterally between rooms on the same floor. A trigger's position
and dimensions determine the zoom origin and scale. Put the trigger on the
region that represents the destination.

Zumly shows up to three depth layers, current, parent and grandparent. Older
ancestors detach and return on zoom-out. Kept siblings can add more nodes.
A `.z-view` uses `contain: strict`. Give each view a width and height, whether
it fills the canvas or appears as a smaller card or dial.

## Build a room picker

Give the absolutely positioned canvas a sized, positioned parent. Keep scrolling
inside views. Use `overflow: clip` on wrappers to prevent focus or programmatic
scrolling from shifting the canvas.

```html
<div class="house">
  <div id="rooms" class="zumly-canvas"></div>
</div>
```

```css
.house { position: relative; height: 100dvh; overflow: clip; }
.house .z-view { box-sizing: border-box; padding: 1rem; }
.house .picker {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(10rem, 100%), 1fr));
  gap: 1rem;
}
.house .room {
  width: min(85%, 28rem);
  height: min(80%, 22rem);
  overflow: auto;
  background: white;
  color: #18243c;
}
.house button:focus-visible { outline: 3px solid #3863ed; outline-offset: 3px; }
```

```js
import Zumly from 'zumly'
import 'zumly/style.css'

const app = new Zumly({
  mount: '#rooms',
  initialView: 'house',
  componentContext: { temperatures: { kitchen: 21, bedroom: 18 } },
  lateralNav: { keepAlive: true, swipe: true },
  views: {
    house: `<div class="z-view picker">
      <button type="button" class="zoom-me" data-to="room"
        data-id="kitchen" data-title="Kitchen">Kitchen</button>
      <button type="button" class="zoom-me" data-to="room"
        data-id="bedroom" data-title="Bedroom">Bedroom</button>
    </div>`,
    room ({ target, props, context, onActivate }) {
      target.className = 'z-view room'
      target.innerHTML = `<h1></h1><p></p>
        <button type="button" class="zoom-me" data-to="thermostat">Adjust</button>`
      target.querySelector('h1').textContent = props.title || props.id
      const adjust = target.querySelector('button')
      adjust.dataset.id = props.id
      const paint = () => {
        target.querySelector('p').textContent = `${context.temperatures[props.id]} °C`
      }
      paint()
      onActivate(paint)
    },
    thermostat ({ target, props, context }) {
      target.className = 'z-view room'
      target.innerHTML = '<button type="button">Raise temperature by 1 °C</button>'
      target.querySelector('button').onclick = () => {
        context.temperatures[props.id] += 1
      }
    }
  }
})

app.on('viewChanged', ({ viewName, node }) => {
  document.title = node.querySelector('h1')?.textContent || viewName
})
await app.init()
```

A trigger passes its dataset into `ctx.props`. Here both buttons open `room`.
Their `data-id` values give them distinct identities. `data-title` names the
sibling dot. Use `data-sibling="false"` to exclude a trigger from the group.

Sibling identity combines the view name with nonempty scalar user props.
Zumly's own options, such as `data-title`, `data-with-*`, `data-deferred`,
`data-hide-trigger` and gesture markers, do not distinguish siblings.
Keep unrelated metadata and secrets off triggers. Router paths expose
identity params in the hash.

## Navigate from code

With the picker at its initial view, these steps exercise both axes.

```js
const kitchen = document.querySelector('#rooms [data-id="kitchen"]')
await app.zoomIn(kitchen)
await app.goTo('room', { mode: 'lateral', props: { id: 'bedroom' } })
await app.back() // Kitchen
await app.zoomOut() // House
```

- Await each navigation. Calls made during another navigation are ignored.
- `zoomIn(trigger)` uses a real origin. Passing a sibling trigger in the parent
  moves laterally. Other background triggers are ignored with a warning.
- `zoomTo('room', { props: { id: 'kitchen' } })` and `goTo` without a mode
  use a centered synthetic trigger. A lateral `goTo` merges the target trigger's
  data with your props, with explicit props taking precedence.
- `back()` first undoes lateral history at this level. Each depth keeps its
  history. `zoomOut(2)` or `zoomOut({ to: 'house' })` goes directly up the stack.
- For browser Back, import `ZumlyRouter` from `zumly` and call
  `app.use(ZumlyRouter)` before `init()`. A hash can look like
  `#/house/room?id=kitchen`. Direct deep-link startup and Forward are unsupported.
- Subscribe to `viewChanged` before `init()` to include the initial view.
  Its payload has `type`, `viewName`, `from`, `zoomLevel` and `node`.
  Use `app.off(event, handler)` when removing an individual subscription.

## Choose a view lifecycle

| Source | When to use it |
| --- | --- |
| HTML string or URL | Static, trusted markup with one root. These views can be prefetched. URLs are cached for five minutes. |
| Function | Render from `ctx.props`, `ctx.trigger` or services in `ctx.context`. Async functions work too. |
| Object with `render(ctx)` and `mounted(node)` | Measure or initialize a widget once the node is in the canvas. |
| DOM element | Clone an existing element. |
| Custom element | Register a hyphenated tag and use it as the destination. Zumly waits for its definition. |

A function can return HTML, an element, or fill `ctx.target` and return nothing.
In that last case, `target` itself is the view. Put the content directly inside
it. Use `textContent` for dynamic text and trusted templates for `innerHTML`.

Initialize once per rendered instance. Use `onActivate` to refresh a returning
ancestor or kept sibling. Preserve the existing trigger while repainting so focus
can return to it. Use `onCleanup` for timers, observers, subscriptions, nested
apps and framework roots. It runs once on disposal, which can happen much later
than navigation away.

### Framework integration

Create the Zumly instance once after its canvas mounts. Pass the actual element
as `mount`, such as `canvasRef.current` in a React effect. Call `app.destroy()`
when the host unmounts. Each framework view also owns its own cleanup.
The examples assume a size rule such as `.zumly-canvas > .z-view { width: 100%; height: 100%; }`.

```jsx
import { createRoot } from 'react-dom/client'
import Detail from './Detail.jsx'

function detail ({ target, props, onCleanup }) {
  const root = createRoot(target)
  onCleanup(() => root.unmount())
  root.render(<Detail id={props.id} />)
}
```

```js
import { createApp } from 'vue'
import Detail from './Detail.vue'

function detail ({ target, props, onCleanup }) {
  const component = createApp(Detail, { id: props.id })
  component.mount(target)
  onCleanup(() => component.unmount())
}
```

```js
import { mount, unmount } from 'svelte'
import Detail from './Detail.svelte'

function detail ({ target, props, onCleanup }) {
  const component = mount(Detail, { target, props: { id: props.id } })
  onCleanup(() => unmount(component))
}
```

The Svelte example uses Svelte 5. With the legacy constructor, pair
`new Detail({ target, props })` with `onCleanup(() => component.$destroy())`.

## Keep controls usable

Prefer named native buttons for Enter and Space. Keep a visible focus ring.
Background views become inert and hidden from assistive technology. After a
transition, focus goes to an eligible control or the current view. On zoom-out,
Zumly first tries to restore focus to the return trigger. Check this after a
sibling change too. Reduced motion selects the instant driver automatically.

```html
<div data-z-interactive>
  <canvas tabindex="0" aria-label="Map"></canvas>
  <button type="button" class="zoom-me" data-to="station">Station details</button>
</div>
```

- `data-z-interactive` keeps arrow keys, wheel, swipe and pinch with the widget.
  Explicit triggers inside still work. `data-no-swipe` reserves horizontal drags.
- Keep a visible back button when a widget fills the view. Pinch zoom-out is
  opt-in via `inputs: { pinch: true }`. Both fingers must start in the same
  canvas outside interactive widgets and editable fields.
- Mount nested canvases on distinct elements and destroy each instance. Zumly
  recognizes nested controls in open shadow roots. Mark a closed root's host
  with `data-z-interactive` to reserve its gestures.

## Combine Orbit and Zumly

Orbit handles radial layout and camera movement inside a scene. Zumly handles
zoom navigation between views. Interactive Orbit cameras already expose
`data-orbit-interactive`. Make a satellite's capsule a trigger so its own box
defines the origin. An `o-arc` can occupy the entire ring box.

```html
<div class="z-view dial">
  <div class="bigbang">
    <div class="gravity-spot">
      <div class="orbit-7">
        <div class="satellite">
          <button type="button" class="capsule zoom-me" data-to="room"
            data-id="kitchen" data-hide-trigger="fade">Kitchen</button>
        </div>
      </div>
    </div>
  </div>
</div>
```

Give the dial a background and a square size such as `width: min(78vmin, 620px)`
with `aspect-ratio: 1`. Update `o-progress` values on activation. See the
[Orbit integration guide](https://zumerlab.com/zumly/integrations/orbit-css.html) and
[dial demo](https://github.com/zumerlab/zumly/blob/main/demos/orbit-dial.html).

## Tune and verify

Use `data-with-duration="300ms"`, `data-with-ease="ease-out"`,
`data-with-cover="height"` or `data-with-stagger="50"` on an individual trigger.
Separate background filters with `|` in `data-with-effects`. Try
`transitions: { animateEffects: false }` for costly background filters.
`data-deferred` delays content insertion until after the zoom. Check how that
affects measurement and focus. Use `preload` selectively for cacheable views.

Check narrow screens, resize, keyboard navigation, scrolling inside views,
repeated sibling visits, browser Back during motion and teardown while a view
loads. Verify focus, state, cleanup and a fresh mount after `app.destroy()`.
