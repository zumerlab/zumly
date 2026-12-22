// The plot is outside Zumly's canvas so it stays still during the zoom.
function runDriverExample (name, transitions) {
  const timings = [['quick', '400ms'], ['slow', '1400ms']]
  const views = {
    list: `<div class="z-view choices" data-title="Compare">
      <h1>${name}</h1>
      <code>${transitions.ease || 'opacity · ease'}</code>
      <div class="speeds">${timings.map(([id, duration]) =>
        `<button class="zoom-me ${id}" data-to="${id}" data-with-duration="${duration}">${duration}</button>`).join('')}</div>
    </div>`
  }
  for (const [id, duration] of timings) {
    views[id] = `<div class="z-view sample ${id}" data-title="${duration}">
      <h2>${duration}</h2><button>Compare again</button>
    </div>`
  }

  const app = new Zumly({ mount: '.canvas', initialView: 'list', views, transitions, lateralNav: false, depthNav: false })
  const path = document.querySelector('.trace')
  const output = document.querySelector('output')
  let start
  let points
  app.on('transitionProgress', ({ phase, depth }) => {
    if (phase === 'start') {
      start = performance.now()
      points = []
    }
    const elapsed = Math.round(performance.now() - start)
    // Keep the time scale fixed for both durations. Expand if the browser takes longer.
    points.push([elapsed, 50 - 48 * depth])
    const scale = 600 / Math.max(1600, elapsed)
    path.setAttribute('points', points.map(([ms, y]) => `${ms * scale},${y}`).join(' '))
    output.textContent = `${Math.round(depth * 100)}% · ${elapsed} ms`
  })
  app.on('viewChanged', ({ node }) => {
    const back = node?.querySelector('.sample button')
    if (back) back.onclick = () => app.zoomOut()
  })
  app.init()
}
