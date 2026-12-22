// Keep the old shared links working. Reading the docs never depends on the demo.
function redirectLegacyLink () {
  const previous = location.hash.split('/')[2]
  const routes = { why: 'learn/#what', learn: 'learn/', api: 'api.html', showcases: 'showcases.html' }
  if (location.hash.startsWith('#/home/') && Object.hasOwn(routes, previous)) {
    location.replace(routes[previous])
  }
}
redirectLegacyLink()
window.addEventListener('hashchange', redirectLegacyLink)

const canvas = document.querySelector('#dive')
const cover = document.querySelector('#cover')
const detail = document.querySelector('#detail')
async function dive () {
  const surface = cover.cloneNode(true)
  surface.querySelector('button').disabled = false
  const app = new Zumly({
    mount: canvas,
    initialView: 'surface',
    views: { surface: surface.outerHTML, light: detail.innerHTML },
    transitions: { driver: 'fly', duration: '750ms', ease: 'cubic-bezier(.45,0,.2,1)' },
    inputs: { wheel: false },
    depthNav: false,
    lateralNav: false
  })
  app.on('transitionProgress', ({ depth }) => {
    canvas.parentNode.style.setProperty('--depth', depth)
  })
  app.on('viewChanged', ({ type, viewName }) => {
    if (type !== 'init') window.zumerlab?.track('zoom_view', { view: viewName, nav: type })
  })
  canvas.addEventListener('click', event => {
    if (event.target.closest('[data-back]')) app.zoomOut()
  })
  await app.init()
  if (!canvas.querySelector('.is-current-view')) throw new Error('No initial view')
  cover.remove()
}

if (window.Zumly) dive().catch(() => { canvas.hidden = true })
