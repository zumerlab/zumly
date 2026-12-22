if (window.Zumly && window.ZumlyShowcases?.phone) {
  const Z = window.Zumly
  const examples = ['house', 'phone', 'mission', 'assembly']
  const views = {
    // Each card is a thumbnail of the showcase's first view, so the zoom into it is seamless
    showcases: function ({ target, onActivate }) {
      onActivate(() => {
        examples.forEach(name => {
          const sc = window.ZumlyShowcases[name]
          target.querySelector('[data-to="' + sc.root + '"] .sc-mini').innerHTML = sc.preview()
        })
      })
      const cards = examples.map(function (name) {
        const sc = window.ZumlyShowcases[name]
        return '<div class="sc-card">' +
          '<div class="sc-preview zoom-me" data-to="' + sc.root + '" aria-label="Open ' + sc.title + '"><div class="sc-mini" inert aria-hidden="true">' + sc.preview() + '</div></div>' +
          '<div class="sc-label"><h2>' + sc.title + '</h2><p>' + sc.blurb + '</p>' +
          '<a href="' + sc.page + '" target="_blank" rel="noopener">Open in new tab</a></div></div>'
      }).join('')
      target.className = 'z-view v v-section'
      target.dataset.title = 'Examples'
      target.innerHTML = '<div class="v-inner">' +
        '<h1 class="v-title">Examples</h1><p class="v-sub">Select a preview to zoom in, or open an example in its own tab.</p>' +
        '<div class="sc-grid">' + cards + '</div></div>'
    },
  }
  views.showcases.title = 'Examples'   // names the sibling dot before the view is shown
  examples.forEach(function (name) { Object.assign(views, window.ZumlyShowcases[name].views) })

  const app = new Z({
    mount: '#app',
    initialView: 'showcases',
    views: views,
    transitions: {
      duration: '800ms',
      ease: 'cubic-bezier(.4,0,.2,1)',
      // Dim the views behind, without blur: blurring large moving layers drops frames
      effects: ['brightness(0.5) saturate(0.8)', 'brightness(0.3) saturate(0.6)']
    },
    depthNav: { style: 'title' },
    lateralNav: { position: 'top-center', swipe: true },
    gestures: { follow: true },
    // Sections scroll, so the wheel scrolls them instead of zooming out
    inputs: { wheel: false }
  })

  app.use(Z.Router)
  // Every view a visitor zooms or slides to, for the site analytics (/zumerlab.js)
  app.on('viewChanged', function (e) { if (window.zumerlab && e.type !== 'init') window.zumerlab.track('zoom_view', { view: e.viewName, nav: e.type }) })

  app.init().then(function () {
    document.getElementById('example-links').hidden = true
  })
}
