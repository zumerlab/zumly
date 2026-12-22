// The showcases: three small apps written as plain Zumly views. The gallery
// (showcases.html) adds them to its own views; showcases/*.html run them alone.
//
// window.ZumlyShowcases[name] = { title, blurb, page, root, views, preview() }
//   root      name of the first view
//   views     the views map to merge into a Zumly instance
//   preview() the root view's markup without triggers, for a card thumbnail
//
// Root views size everything in container units, so a thumbnail is the same
// view drawn small and zooming from the card into the view is seamless.
;(function () {
  'use strict'
  var showcases = window.ZumlyShowcases = {}
  // A function view can carry its title, so sibling dots name it before it is shown
  var titled = function (title, fn) { fn.title = title; return fn }
  var plain = function (html) { return html.replace(/\b(zoom-me|z-view)\b/g, '').replace(/\sdata-(to|title)="[^"]*"/g, '') }

  // ── Assembly line: station, issue and checklist ──────────────

  var stations = [
    { id: 'frame', name: 'Frame' }, { id: 'axles', name: 'Axles' },
    { id: 'engine', name: 'Engine', status: 'warn', rate: 71, bars: [92, 90, 88, 84, 80, 76, 73, 71],
      issues: [{ id: 'coolant', title: 'Coolant temperature high', text: 'Cylinder 3 runs 12% hotter than the others since 10:40.', steps: ['Check the coolant level', 'Inspect the thermostat', 'Run a pressure test'] }] },
    { id: 'gearbox', name: 'Gearbox' },
    { id: 'wiring', name: 'Wiring', status: 'fail', rate: 38, bars: [90, 91, 89, 70, 52, 44, 40, 38],
      issues: [
        { id: 'harness', title: 'Harness connector short', text: 'Connector J14 shorts under vibration. 6 units held for rework.', steps: ['Isolate J14', 'Replace the connector', 'Retest the held units'] },
        { id: 'sensor', title: 'MAP sensor offline', text: 'No signal from the manifold pressure sensor on bench 2.', steps: ['Reseat the sensor cable', 'Swap the sensor', 'Calibrate bench 2'] }
      ] },
    { id: 'cab', name: 'Cab' }, { id: 'paint', name: 'Paint' }, { id: 'glass', name: 'Glass' },
    { id: 'wheels', name: 'Wheels' },
    { id: 'brakes', name: 'Brakes', status: 'warn', rate: 84, bars: [95, 94, 93, 92, 90, 88, 86, 84],
      issues: [{ id: 'pads', title: 'Pad stock running low', text: 'Front pads last until 15:30 at the current rate.', steps: ['Order a pad pallet', 'Move stock from line 1'] }] },
    { id: 'test', name: 'Test' }, { id: 'ship', name: 'Ship' }
  ]
  var flagged = stations.filter(function (s) { return s.status })
  var checked = {}

  // Each dashboard redraws from its own state when the user comes back.
  // Gallery previews use the same render function with no event handlers.
  function dashboard (title, classes, render) {
    return titled(title, function (ctx) {
      if (!ctx) return `<div class="sx ${classes}">${render()}</div>`
      ctx.target.className = 'z-view sx ' + classes
      ctx.target.dataset.title = title
      function paint () { ctx.target.innerHTML = render() }
      paint()
      ctx.onActivate(paint)
    })
  }

  const machines = {
    frame: 'M5 7h30v18H5z M12 7v18 M28 7v18 M12 7l16 18 M28 7L12 25',
    axles: 'M4 7h6v18H4z M30 7h6v18h-6z M10 14h6a5 5 0 018 0h6 M10 18h6a5 5 0 008 0h6',
    engine: 'M3 11h7l4-5h13v5h5v5h5v8h-6v-3h-4v5H13l-4-5H3z M15 11v4m5-4v4m5-4v4',
    gearbox: 'M6 10h8l3-5h11l7 9v6l-7 7H16l-4-5H6z M25 16a5 5 0 11-10 0a5 5 0 1110 0',
    wiring: 'M4 4v8m6-8v8m6-8v8M2 12h16v7H2z M10 19v3c0 7 18 7 18 0v-6 M22 8h12v8H22z M25 4v4m6-4v4',
    cab: 'M4 24V13l9-8h13l6 10h4v9H4z M10 15l6-7h8l4 7z M18 9v6',
    paint: 'M6 8h16v6H6z M10 14l-3 12h6l3-12 M13 8V3h8v5 M26 9l10-4m-10 7h10m-10 3l10 5',
    glass: 'M3 25L9 7Q20 3 31 7l6 18Q20 21 3 25z M13 17l6-7m-2 10l7-9',
    wheels: 'M32 16a12 12 0 11-24 0a12 12 0 1124 0 M26 16a6 6 0 11-12 0a6 6 0 1112 0 M20 10v12m-6-6h12',
    brakes: 'M29 21a11 11 0 11-9-16 M23 16a4 4 0 11-8 0a4 4 0 118 0 M23 3q10 1 11 13h-7q0-5-6-7z',
    test: 'M4 5h32v19H4z M8 16h6l3-6 4 10 3-6h8 M15 28h10',
    ship: 'M2 21V7h22v14H13m11 0v-9h7l6 6v3h-3 M13 23a4 4 0 11-8 0a4 4 0 118 0 M34 23a4 4 0 11-8 0a4 4 0 118 0'
  }

  function machine (id) {
    return `<svg viewBox="0 0 40 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${machines[id]}"/></svg>`
  }

  function completed (station, issue) {
    return issue.steps.filter((_, i) => checked[station.id + '-' + issue.id + '-' + i]).length
  }

  function openIssues (station) {
    return station.issues.filter(issue => completed(station, issue) < issue.steps.length).length
  }

  const assemblyRoot = dashboard('Assembly line', 'sx-assembly sx-root', () => {
    const open = flagged.filter(openIssues)
    const count = open.reduce((sum, s) => sum + openIssues(s), 0)
    return `<header class="sx-head"><div><h1>Assembly line</h1><p>Line 2 · Shift B</p></div>
      <div class="sx-kpis"><span><b>${stations.length - open.length}/12</b> clear</span><span class="is-alert"><b>${count}</b> open issues</span></div></header>
      <div class="sx-stations">${stations.map((s, i) => {
        const pending = s.issues && openIssues(s)
        const tile = `<small>${String(i + 1).padStart(2, '0')}</small>${machine(s.id)}<b>${s.name}</b>`
        if (!s.issues) return `<div class="sx-station">${tile}<i>Running</i></div>`
        return `<button class="sx-station zoom-me is-${pending ? s.status : 'done'}" data-hide-trigger="true" data-to="assembly-${s.id}">
          ${tile}<i>${pending ? (s.status === 'fail' ? 'Stopped' : 'Slow') : 'Resolved'}</i></button>`
      }).join('')}</div>
      <p class="sx-hint">${count ? 'Open ' + open[0].name + ' and complete a repair checklist.' : 'All four issues resolved. Reopen a station to review the work.'}</p>`
  })

  const assemblyViews = { assembly: assemblyRoot }
  flagged.forEach(s => {
    assemblyViews['assembly-' + s.id] = dashboard(s.name, 'sx-assembly sx-panel', () => {
      const count = openIssues(s)
      return `<header class="sx-head"><div><h2>${s.name}</h2><p>${count ? count + ' open' : 'All issues resolved'}</p></div>
        <span class="sx-rate">${s.rate}% of target at last check</span></header>
        <div class="sx-split">
          <div class="sx-chart"><p>Hourly output · % of target</p>
            <div class="sx-bars">${s.bars.map(v => `<i style="--v:${v}%"><span>${v}</span></i>`).join('')}</div>
          </div>
          <div class="sx-issues"><p>Repair checklists</p>${s.issues.map(issue => {
            const done = completed(s, issue)
            return `<button class="sx-issue zoom-me" data-hide-trigger="true" data-to="assembly-${s.id}-${issue.id}">
              <b>${issue.title}</b><span>${done === issue.steps.length ? 'Resolved' : done + ' of ' + issue.steps.length + ' steps done'}</span>
              <progress value="${done}" max="${issue.steps.length}"></progress></button>`
          }).join('')}</div>
        </div>`
    })
    s.issues.forEach(issue => {
      const key = s.id + '-' + issue.id
      assemblyViews['assembly-' + key] = titled(issue.title, ({ target }) => {
        target.className = 'z-view sx sx-assembly sx-issue-view'
        target.dataset.title = issue.title
        target.innerHTML = `<p class="sx-kicker">${s.name}</p><h2>${issue.title}</h2><p>${issue.text}</p>
          <ul class="sx-steps">${issue.steps.map((step, i) => {
            const id = key + '-' + i
            return `<li><label><input type="checkbox" data-step="${id}" ${checked[id] ? 'checked' : ''}> ${step}</label></li>`
          }).join('')}</ul><output></output>`
        function update () {
          const done = completed(s, issue)
          target.querySelector('output').textContent = done === issue.steps.length
            ? 'Resolved. Return to ' + s.name + ' to review the station.'
            : done + ' of ' + issue.steps.length + ' steps done'
        }
        target.addEventListener('change', e => {
          checked[e.target.dataset.step] = e.target.checked
          update()
        })
        update()
      })
    })
  })

  showcases.assembly = {
    title: 'Assembly line', page: 'showcases/assembly-line.html',
    blurb: 'Open Wiring, finish a checklist and see the issue count drop on the line.',
    root: 'assembly', views: assemblyViews,
    preview: function () { return plain(assemblyRoot()) }
  }

  // ── Smart home: rooms are squares, a light opens a smaller square ───

  var rooms = [
    { id: 'living', name: 'Living room', temp: 22.5, lights: [['sofa', 'Sofa lamp', true, 70], ['ceiling', 'Ceiling', false, 100]] },
    { id: 'kitchen', name: 'Kitchen', temp: 23.1, lights: [['counter', 'Counter', true, 90]] },
    { id: 'bedroom', name: 'Bedroom', temp: 20.4, lights: [['bedside', 'Bedside', false, 40], ['ceiling', 'Ceiling', false, 100]] },
    { id: 'office', name: 'Office', temp: 21.8, lights: [['desk', 'Desk lamp', true, 100]] }
  ].map(function (room) {
    room.lights = room.lights.map(function (l) { return { id: l[0], name: l[1], on: l[2], level: l[3] } })
    return room
  })
  var lightsOn = function (room) { return room.lights.filter(function (l) { return l.on }).length }

  function houseRoot (ctx) {
    var html = function () {
      return '<header class="sx-head"><div><h1>Home</h1><p>Sunday · 19:40</p></div><div class="sx-kpis"><span><b>14°</b> outside</span><span><b>' +
        rooms.reduce(function (n, r) { return n + lightsOn(r) }, 0) + '</b> lights on</span></div></header>' +
        '<div class="sx-rooms">' + rooms.map(function (r) {
          return '<div class="sx-room zoom-me" data-to="house-' + r.id + '"><b>' + r.name + '</b><span>' + r.temp.toFixed(1) + '°</span><i>' + lightsOn(r) + ' of ' + r.lights.length + ' lights on</i></div>'
        }).join('') + '</div>' +
        '<p class="sx-hint">Open a room and switch a light: the house keeps it. Arrows or a swipe move between rooms.</p>'
    }
    if (!ctx || !ctx.target) return '<div class="z-view sx sx-home sx-root" data-title="Home">' + html() + '</div>'
    // A function view repaints when you come back, so the counts follow the switches
    ctx.target.className = 'z-view sx sx-home sx-root'
    ctx.target.dataset.title = 'Home'
    var paint = function () { ctx.target.innerHTML = html() }
    paint()
    ctx.onActivate(paint)
  }

  var houseViews = { house: houseRoot }
  rooms.forEach(function (room) {
    houseViews['house-' + room.id] = titled(room.name, function (ctx) {
      var target = ctx.target
      target.className = 'z-view sx sx-home sx-panel sx-square'
      target.dataset.title = room.name
      var paint = function () {
        target.innerHTML = '<header class="sx-head"><div><h2>' + room.name + '</h2><p>' + room.temp.toFixed(1) + '° · humidity 44%</p></div></header>' +
          '<div class="sx-lights">' + room.lights.map(function (l) {
            return '<div class="sx-light' + (l.on ? ' is-on' : '') + '"><button type="button" class="sx-switch" data-light="' + l.id + '" aria-pressed="' + l.on + '" aria-label="' + l.name + '"></button>' +
              '<div class="zoom-me sx-light-open" data-to="house-' + room.id + '-' + l.id + '"><b>' + l.name + '</b><span>' + (l.on ? l.level + '%' : 'Off') + '</span></div></div>'
          }).join('') + '</div>'
      }
      paint()
      ctx.onActivate(paint)
      target.addEventListener('click', function (e) {
        var button = e.target.closest('[data-light]')
        if (!button) return
        var light = room.lights.find(function (l) { return l.id === button.dataset.light })
        light.on = !light.on
        paint()
      })
    })
    room.lights.forEach(function (light) {
      houseViews['house-' + room.id + '-' + light.id] = titled(light.name, function (ctx) {
        var target = ctx.target
        target.className = 'z-view sx sx-home sx-panel sx-square sx-small'
        target.dataset.title = light.name
        target.innerHTML = '<h2>' + light.name + '</h2><p>' + room.name + '</p><output>' + light.level + '%</output>' +
          '<input type="range" min="0" max="100" value="' + light.level + '" aria-label="Brightness">'
        var range = target.querySelector('input')
        range.addEventListener('input', function () {
          light.level = Number(range.value)
          light.on = light.level > 0
          target.querySelector('output').textContent = light.level + '%'
        })
      })
    })
  })

  showcases.house = {
    title: 'Smart home', page: 'showcases/smart-home.html',
    blurb: 'Dim a lamp, then return to the room to see which lights are on.',
    root: 'house', views: houseViews,
    preview: function () { return plain(houseRoot()) }
  }

  // ── Mission control: circles that open circles ───────────────────────

  var satellites = [
    { id: 'aqua', name: 'AQUA-7', orbit: 'Low Earth · 705 km', angle: -90, systems: [['power', 'Power', 96], ['link', 'Link', 88], ['thermal', 'Thermal', 91]] },
    { id: 'helio', name: 'HELIO-3', orbit: 'L1 halo', angle: -30, systems: [['power', 'Power', 31], ['link', 'Link', 64], ['thermal', 'Thermal', 42]] },
    { id: 'relay', name: 'RELAY-12', orbit: 'Geostationary', angle: 30, systems: [['power', 'Power', 99], ['link', 'Link', 97], ['thermal', 'Thermal', 93]] },
    { id: 'polar', name: 'POLAR-9', orbit: 'Sun-synchronous', angle: 90, systems: [['power', 'Power', 82], ['link', 'Link', 58], ['thermal', 'Thermal', 90]] },
    { id: 'deep', name: 'DEEP-4', orbit: 'Heliocentric', angle: 150, systems: [['power', 'Power', 74], ['link', 'Link', 81], ['thermal', 'Thermal', 86]] },
    { id: 'cosmo', name: 'COSMO-2', orbit: 'L2 halo', angle: 210, systems: [['power', 'Power', 90], ['link', 'Link', 77], ['thermal', 'Thermal', 61]] }
  ]
  var level = function (v) { return v < 50 ? 'fail' : v < 70 ? 'warn' : 'ok' }

  const backups = new Set()
  const score = (s, sys) => backups.has(s.id + '-' + sys[0]) ? 94 : sys[2]
  const weakest = s => Math.min(...s.systems.map(sys => score(s, sys)))
  const satelliteIcon = `<svg viewBox="0 0 54 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6">
    <path d="M4 11h14v10H4zM36 11h14v10H36zM11 11v10m32-10v10M4 16h17m12 0h17"/>
    <rect x="21" y="9" width="12" height="14" rx="2" fill="currentColor"/>
    <path d="M21 3q6 9 12 0M27 7v3m-4 17q4-4 8 0m-11 3q7-7 14 0"/>
  </svg>`

  const missionRoot = dashboard('Mission control', 'sx-mission sx-root', () => {
    const total = state => satellites.filter(s => level(weakest(s)) === state).length
    const alert = satellites.find(s => weakest(s) < 50) || satellites.find(s => weakest(s) < 70)
    return `<header class="sx-head"><div><h1>Mission control</h1><p>Fleet simulation · 6 spacecraft</p></div>
      <div class="sx-kpis"><span><b>${total('ok')}</b> nominal</span><span class="is-alert"><b>${total('warn')}</b> ${total('warn') === 1 ? 'warning' : 'warnings'}</span>
      <span class="is-fail"><b>${total('fail')}</b> critical</span></div></header>
      <div class="sx-orbit"><div class="sx-planet"></div>
        ${satellites.map(s => `<button class="sx-sat zoom-me is-${level(weakest(s))}" data-hide-trigger="true" data-to="mission-${s.id}" style="--a:${s.angle}deg">
          ${satelliteIcon}<b>${s.name}</b><span>${weakest(s)}%</span></button>`).join('')}
      </div>
      <p class="sx-hint">${alert ? 'Open ' + alert.name + ' and switch the weakest system to backup.' : 'All systems nominal. Select any spacecraft to review its systems.'}</p>`
  })

  const missionViews = { mission: missionRoot }
  satellites.forEach(s => {
    missionViews['mission-' + s.id] = dashboard(s.name, 'sx-mission sx-disc', () =>
      `<p class="sx-kicker">${s.orbit}</p><h2>${s.name}</h2>
      <div class="sx-systems">${s.systems.map(sys => {
        const v = score(s, sys)
        return `<button class="sx-sys zoom-me is-${level(v)}" data-hide-trigger="true" data-to="mission-${s.id}-${sys[0]}" style="--v:${v}">
          <b>${v}%</b><span>${sys[1]}</span></button>`
      }).join('')}</div><p>Choose a system</p>`)
    s.systems.forEach(sys => {
      const key = s.id + '-' + sys[0]
      const title = sys[1] + ' · ' + s.name
      missionViews['mission-' + key] = titled(title, ({ target }) => {
        target.className = 'z-view sx sx-mission sx-disc sx-gauge-view'
        target.dataset.title = title
        target.innerHTML = `<p>${title}</p><div class="sx-gauge"><b></b><span></span></div><button type="button"></button>`
        const toggle = target.querySelector('button')
        function paint () {
          const v = score(s, sys)
          target.style.setProperty('--v', v)
          target.style.setProperty('--c', 'var(--sx-' + level(v) + ')')
          target.querySelector('b').textContent = v + '%'
          target.querySelector('span').textContent = backups.has(key) ? 'Backup active' : v < 50 ? 'Critical' : v < 70 ? 'Warning' : 'Nominal'
          toggle.textContent = backups.has(key) ? 'Restore primary' : 'Use backup'
        }
        toggle.onclick = () => {
          if (backups.has(key)) backups.delete(key)
          else backups.add(key)
          paint()
        }
        paint()
      })
    })
  })

  showcases.mission = {
    title: 'Mission control', page: 'showcases/mission-control.html',
    blurb: 'Find HELIO-3, switch Power to backup and check the fleet’s status.',
    root: 'mission', views: missionViews,
    preview: function () { return plain(missionRoot()) }
  }

  // Options each showcase wants when it runs alone
  showcases.options = {
    transitions: { duration: '750ms', ease: 'cubic-bezier(.4,0,.2,1)', effects: ['brightness(0.5) saturate(0.8)', 'brightness(0.3) saturate(0.6)'] },
    lateralNav: { swipe: true },
    gestures: { follow: true },
    inputs: { pinch: true }
  }
  showcases.depthNav = { assembly: { style: 'title' }, house: { style: 'title' }, mission: { style: 'rings' } }
})()
