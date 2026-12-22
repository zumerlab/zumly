### Changelog

All notable changes to this project will be documented in this file. 

#### [v1.4.0](https://github.com/zumerlab/zumly/compare/v1.3.0...v1.4.0)

> 22 December 2026

**Features**

- **drivers:** add Fly for full-panel zooms and lateral transitions [`0606d5a`](https://github.com/zumerlab/zumly/commit/0606d5a159c7ef01f284dd12c1544dc46eecfff6)
- **core:** emit transitionProgress across drivers, WebGL and gestures [`14f93e1`](https://github.com/zumerlab/zumly/commit/14f93e13c03a8fc6fda96aa4d9db6fbe0374f2e3)

**Docs**

- update Zumly 1.3 skills for Claude, Codex and ChatGPT [`e5efe93`](https://github.com/zumerlab/zumly/commit/e5efe936e810667ee3cf354b0c5cc107021cedac)
- describe transitionProgress and Fly configuration [`f9527da`](https://github.com/zumerlab/zumly/commit/f9527dabd2bd36c1e1548ec70245ccf445ee4a56)
- recommend a single worker for WebKit history tests [`f432ec6`](https://github.com/zumerlab/zumly/commit/f432ec62e4c012dca198e53cd03cab40eb44d85c)

**Chores**

- align bump and release with SnapDOM and avoid duplicate compilation [`#21`](https://github.com/zumerlab/zumly/pull/21)
- align release scripts with SnapDOM and compile once per package [`de90619`](https://github.com/zumerlab/zumly/commit/de906198769a411414ad31e1a03da752da0c5bb3)

**Other**

- Update the Zumly 1.3 skill for Claude Code, Codex and chat assistants [`#22`](https://github.com/zumerlab/zumly/pull/22)

#### [v1.3.0](https://github.com/zumerlab/zumly/compare/v1.2.4...v1.3.0)

> 16 December 2026

**Fixes**

- keep gestures, focus and back controls local to their canvas [`728295e`](https://github.com/zumerlab/zumly/commit/728295e90913af4f6eb58f99f920b70cfe7c1284)
- restore encoded routes on Back and preserve unrelated hashes [`476c269`](https://github.com/zumerlab/zumly/commit/476c26970cd0649214278b93c64196392af45d5c)
- return focus to the opening trigger on zoom-out [`1c2a479`](https://github.com/zumerlab/zumly/commit/1c2a4799283fc77e3f69852b8cbf71eb6c6b8ec3)
- finish pending CSS and WAAPI transitions before remount [`8d0d5f1`](https://github.com/zumerlab/zumly/commit/8d0d5f1eab14abe1997cc5c6e7a92eb374f65d83)
- respect shadow widgets and ARIA controls inside zoomable cards [`d5bf116`](https://github.com/zumerlab/zumly/commit/d5bf1168f061cf8c9c49dbe13f29388a9dfe93b6)
- release interrupted swipes and isolate mixed touch gestures [`ac7d499`](https://github.com/zumerlab/zumly/commit/ac7d499bf819dbfb4d460707e03f215f9645b58a)
- keep focus and keyboard navigation in the active shadow canvas [`1d31572`](https://github.com/zumerlab/zumly/commit/1d31572a4c3f9ea924634e38c9d8d10c7057b640)
- keep independent canvases alive when a parent unmounts [`1f3b80c`](https://github.com/zumerlab/zumly/commit/1f3b80c03a2cd464f3e3ea48ee6be128c6c35e8c)
- keep incoming views measurable during rapid navigation [`7cf1ce8`](https://github.com/zumerlab/zumly/commit/7cf1ce8d55ecc8ccfccc5e2216e216a4e674c44a)
- stop library transitions when a canvas is destroyed [`2300d4c`](https://github.com/zumerlab/zumly/commit/2300d4cb26dd0606b73ca12ba4b74a633c257706)
- resume route updates after rejected browser history writes [`44c6df7`](https://github.com/zumerlab/zumly/commit/44c6df7ca9a8c8ad3d1e60fd41f115aa591d209b)
- dispose deferred content when zoom start destroys the view [`8fb1c1c`](https://github.com/zumerlab/zumly/commit/8fb1c1cecbc01d94bac2131b34eb6c44cdb9f59a)
- exclude gesture attributes from view identity and URL params [`8417678`](https://github.com/zumerlab/zumly/commit/84176782c6f57c392aa3c4abad2bfdd82b6b49c7)

**Docs**

- keep Orbit triggers focused when refreshing a Zumly view [`2ec4e86`](https://github.com/zumerlab/zumly/commit/2ec4e86b55c937ae7cfd94812e408e46b630090e)
- explain interactive regions, nested navigation and focus with Orbit [`d451d94`](https://github.com/zumerlab/zumly/commit/d451d948bd4d2e4558dd5c6e9056d5f357caee55)
- clarify gesture ownership and URL encoding [`93efbb2`](https://github.com/zumerlab/zumly/commit/93efbb2eb2a0596008ed257f2a3e45b751ac8d57)
- install the plugin in one command, and name the versions now published [`40e93c6`](https://github.com/zumerlab/zumly/commit/40e93c69b6e6a3bca02088a0236bfd133d843e58)
- SnapDOM joins the agent skills [`6e4ee43`](https://github.com/zumerlab/zumly/commit/6e4ee43aeaf45cdfb873db14bf322cda1f41a4fa)
- drop the never-star line from the agent skill and its page [`00a3f2c`](https://github.com/zumerlab/zumly/commit/00a3f2c9fff42b9ad1c9b18e631c7f7f0d7bfd7d)

**Tests**

- exercise gestures, resize and history reliably across browser engines [`6732c6d`](https://github.com/zumerlab/zumly/commit/6732c6da94505b31bec9baa2e836a814ede6cd3c)
- avoid redundant history writes in unrelated canvas cases [`294cbbb`](https://github.com/zumerlab/zumly/commit/294cbbbc4a78c2a49a06baadb6a78cf851cbdd34)

**Other**

- Merge pull request #20 from zumerlab/fix/declarative-navigation [`cff8360`](https://github.com/zumerlab/zumly/commit/cff836021dffb6ace35e9148ea2e99b7e7788ff8)
- zoomIn() with a sibling's trigger in the parent moves to that sibling [`f3c590d`](https://github.com/zumerlab/zumly/commit/f3c590df7bae03a00ff06aa94e670a5f1e8a9570)

#### [v1.2.4](https://github.com/zumerlab/zumly/compare/v1.2.3...v1.2.4)

> 12 November 2026

**Fixes**

- zoomIn() ignores a trigger in a view behind the current one [`8e01d78`](https://github.com/zumerlab/zumly/commit/8e01d78dfce536ddd245ebd577297dccf9f65868)
- goTo() lateral with props gives the view its trigger's data [`a2db193`](https://github.com/zumerlab/zumly/commit/a2db1939d21206b363ad2ebb49717e9cc090fe20)
- **router:** back() undoing a lateral move no longer adds a history entry [`1bf4eea`](https://github.com/zumerlab/zumly/commit/1bf4eea143823751d6b2fe7060421c7ef25215e1)

**Docs**

- playground guide [`ae8fb82`](https://github.com/zumerlab/zumly/commit/ae8fb829c6c1e0b05831942110c22a6505554c0f)
- **site:** header fits on phones [`20cdaff`](https://github.com/zumerlab/zumly/commit/20cdaff56b91df80d43b14bb643911df53cc9710)
- explain how Zumly works [`e564fa7`](https://github.com/zumerlab/zumly/commit/e564fa7993866e5ab365437d555b831ac48de8ad)
- **site:** redirect /drivers/ and /integrations/ to the guides [`ab0483b`](https://github.com/zumerlab/zumly/commit/ab0483bd375a25faca53afe230220be1102caff8)
- **readme:** list gestures, labels, inputs.pinch and lateralNav.swipe in the options table [`78e6ff5`](https://github.com/zumerlab/zumly/commit/78e6ff5fd52f31e6b18063fc5db7734a48a63e72)
- say that going back in the app rewrites the history entry [`1adbddd`](https://github.com/zumerlab/zumly/commit/1adbdddf60f94d262c3223676e7871d948148ec3)
- await back() in the driver test snippet [`cfa1924`](https://github.com/zumerlab/zumly/commit/cfa1924715fe7c81ee4018506037c3e551ca7bd2)

**Other**

- Add agent skill for Zumly and ship it in the package [`ccc8870`](https://github.com/zumerlab/zumly/commit/ccc8870c256c7b8e184f40b2317a4ede80b4de90)
- Add an AI agents page to the site and link it from the docs [`3090338`](https://github.com/zumerlab/zumly/commit/3090338d081fb9eeb6cd615485af665e5a2912d6)
- Remove transitions.parallax [`3dde6b2`](https://github.com/zumerlab/zumly/commit/3dde6b2e279ae7dbb6cd9be527b984e6ce7a54d4)
- Deprecate transitions.parallax, which has no effect [`c028a81`](https://github.com/zumerlab/zumly/commit/c028a812dd1b60cf7f274ff97876faef1c985965)
- createFinishGuard returns extend() too [`871f802`](https://github.com/zumerlab/zumly/commit/871f802392b6e3754a1e6ce27b39445bcbcaa564)
- Add a Claude Code plugin manifest and use the zumer marketplace in the install lines [`2dc843a`](https://github.com/zumerlab/zumly/commit/2dc843a6cbb86b499ac6a806fcb2254edb4137f7)
- Correct the version and the CommonJS path in llms-full.txt [`32e7279`](https://github.com/zumerlab/zumly/commit/32e72791ae00f93b1736a5be14f395988d767eea)
- Change logo image source in README [`a5aad47`](https://github.com/zumerlab/zumly/commit/a5aad47af13a81f215cbad59dffa997ed829ef11)

#### [v1.2.3](https://github.com/zumerlab/zumly/compare/v1.2.2...v1.2.3)

> 30 October 2026

**Fixes**

- **touch:** a swipe from a screen edge zooms out instead of sliding the page [`38995fc`](https://github.com/zumerlab/zumly/commit/38995fc3553193eb1c97cdac7deca607bafea007)
- **router:** do not zoom over a back the browser already animated [`6ef03ef`](https://github.com/zumerlab/zumly/commit/6ef03ef04ed27ec0eecd919e61e0bf7ee208eadf)

**Docs**

- architecture guide, the library explored with itself [`b182df7`](https://github.com/zumerlab/zumly/commit/b182df7948177862fc80b4a95d0f25943cdc32b8)
- the home lists every docs page, the same rows as the sidebar [`1c9fa2f`](https://github.com/zumerlab/zumly/commit/1c9fa2ff50f004bf8fe132cb57ba5e2a750e03ce)
- drop the npm and Guides links under the home buttons [`9155382`](https://github.com/zumerlab/zumly/commit/9155382a1b74f3d65eac1139bc0e77f7718c019b)
- room and a rule above the credit line on the home [`f9d8b9d`](https://github.com/zumerlab/zumly/commit/f9d8b9d160fcede9ee229729609775a902f63ae9)
- architecture guide, the library explored with itself [`d87517e`](https://github.com/zumerlab/zumly/commit/d87517eeed703d5550032fd8751e1fbbbe37810e)

**Other**

- Swipe from a screen edge zooms out instead of sliding the page in Safari [`#19`](https://github.com/zumerlab/zumly/pull/19)

#### [v1.2.2](https://github.com/zumerlab/zumly/compare/v1.2.1...v1.2.2)

> 30 October 2026

**Fixes**

- last view's blur no longer grows with depth, and it comes back visible after a zoom-out [`e8938bb`](https://github.com/zumerlab/zumly/commit/e8938bbb5e09ad902ddf23be8303d38e5ca2b54f)

#### [v1.2.1](https://github.com/zumerlab/zumly/compare/v1.2.0...v1.2.1)

> 30 October 2026

**Performance**

- Improves animations in CSS driver [`c165fbe`](https://github.com/zumerlab/zumly/commit/c165fbe72db60269879b8ce8ea18d215848ba5e5)

**Chores**

- increase background size of earth element for better visibility [`c339791`](https://github.com/zumerlab/zumly/commit/c3397911056cc420795ae470f49aa9215dc7e985)



#### [v1.2.0](https://github.com/zumerlab/zumly/compare/v1.1.0...v1.2.0)

> 29 October 2026

**Features**

- a zoom-out fades the view into its trigger [`7a5ef36`](https://github.com/zumerlab/zumly/commit/7a5ef36af199340a5e1d418a1025c2783abb4cfe)

**Fixes**

- flatten stops costing frames at rest and on the way back [`4d8b5a4`](https://github.com/zumerlab/zumly/commit/4d8b5a4d364b90ce049f75a68eb0126c242659d6)
- flatten's photo keeps its own size, centred on the view [`d6d0e89`](https://github.com/zumerlab/zumly/commit/d6d0e8908116093544ec41e027c7ca86059a7565)
- the CSS driver ends a zoom-out with its animation, not on the safety timer [`a0c51b5`](https://github.com/zumerlab/zumly/commit/a0c51b56c7feccf93a7fb97fe46ca6a8f361817d)

**Performance**

- the WAAPI driver starts a zoom-out on the next frame [`fb71e7a`](https://github.com/zumerlab/zumly/commit/fb71e7a5de19b4c8dfc732adb63427f578d9dc73)
- views riding along a zoomOut(n) keep their raster [`a490839`](https://github.com/zumerlab/zumly/commit/a49083955ca9f5518bd9e844840054a6aa0e127c)

**Docs**

- WebGL in the heavy views guide, the API, README and llms [`7c9b16c`](https://github.com/zumerlab/zumly/commit/7c9b16cc46d3ffc7d236234a995ce4fa56022e56)
- heavy views guide on drivers, deferred and the blur Chrome cannot composite [`eb50311`](https://github.com/zumerlab/zumly/commit/eb5031196ecaad754f288405e17a43ac1eb5a4bc)


#### [v1.1.0](https://github.com/zumerlab/zumly/compare/v1.0.0...v1.1.0)

> 27 October 2026

**Features**

- flatten shows heavy views behind as a SnapDOM photo [`82f5042`](https://github.com/zumerlab/zumly/commit/82f50426073edfdfbc54dad2a4cd2df16809adf0)

**Fixes**

- flatten keeps the photo current, so a zoom never opens on old content [`30a7eea`](https://github.com/zumerlab/zumly/commit/30a7eeae1fe347b63c4914f081edba2f103f29bd)

**Docs**

- heavy views guide and demo with SnapDOM's stream [`1e3e898`](https://github.com/zumerlab/zumly/commit/1e3e8981d7707592d598276b9cc765ea14e49456)
- heavy views guide with measured numbers and a blurred demo [`3cdd6b6`](https://github.com/zumerlab/zumly/commit/3cdd6b65bcf9eeed40d39666ae432e5609a428a1)
- send Orbit 1.x readers to the migration guide [`1854d40`](https://github.com/zumerlab/zumly/commit/1854d40cdea6bef61242a9e22f04428a97652abf)
- flatten is not part of 1.0.0 [`5e8378d`](https://github.com/zumerlab/zumly/commit/5e8378d5b85a9df25f0687e0947828301d191e7a)

**Tests**

- run only __tests__, not the copies under .claude/ [`59d81e4`](https://github.com/zumerlab/zumly/commit/59d81e4872a2b64be8562ed07277fbb013c6ca8b)

**Chores**

- require snapdom-plugins 4.4.0 for flatten [`ad2b2f6`](https://github.com/zumerlab/zumly/commit/ad2b2f6eea747bbb5aa8ac94de333c1cf7869a88)



#### [v1.0.0](https://github.com/zumerlab/zumly/compare/v0.97.0...v1.0.0)

> 27 October 2026

Zumly reaches 1.0. It cleans up after itself, explains mistakes in the console, and lets one view back many siblings through the trigger's data.

Four changes can break existing code:

- `lateralNav.mode` defaults to `'always'`: the sibling bar shows whenever there are siblings. Set `mode: 'auto'` for the old behaviour.
- `destroy()` removes the views it put in the canvas. Keep a copy before calling it if you need them.
- A view opened with data carries it in the hash: `#/house/room?id=kitchen`. Views opened without data keep the same hash.
- Lateral moves pass the trigger's data to the view as `props`, as zooming in already did.

- `destroy()` removes the views it put in the canvas (kept-alive siblings and views still loading too) and the `zumly-canvas` class if it added it, so a new instance can start there right away: React StrictMode and hot reload no longer stack two sets of views. Content you put in the canvas stays. The guides no longer empty the canvas themselves. If your code relied on the views staying after `destroy()`, keep a copy before calling it.
- GSAP, Anime.js and Motion slide between siblings like `css` and `waapi`: same transforms, duration, easing and fade, instant with reduced motion, and on time in a hidden tab.
- Triggers that share a view and differ in their data (`data-to="room" data-id="kitchen"`, `data-id="bedroom"`) are separate siblings: a dot each, named by the trigger's `data-title`, with click, the bar, swipe, `back()` and the router keeping them apart. The view gets the trigger's data as `props` on lateral moves too, `goTo('room', { mode: 'lateral', props: { id: 'bedroom' } })` picks one, `lateralNav.siblings` accepts `'room?id=kitchen'` and `getViewStack()` reports `params`.
- The router writes a view's data into its segment: `#/house/room?id=kitchen`. This also applies to a single trigger with data (`data-id`, …) and to `zoomTo()`/`goTo()` with `props`; views opened without data keep the same hash as before.
- Two triggers to the very same view count as one sibling, so the bar no longer shows a dot that goes nowhere.
- Explain mistakes in the console: `initialView` and `data-to` names that are not in `views` (with "Did you mean …?"), unknown option keys, invalid durations and CSS easings, a canvas that stays without size, a mount element without `zumly-canvas`, and a function view that nests another `.z-view` in `ctx.target`.
- Fail an undefined custom element tag after 10 s instead of locking navigation, and name the view in resolver errors.
- Keep every root of a multi-root HTML template (wrapped in a `.z-view`) instead of dropping all but the first.
- Accept an element as `mount` and a number of milliseconds as `duration`.
- Add `ViewContext.onActivate()`, the `viewChanged` event, `canGoBack()`, and `viewName`/`from` on zoom-out events; `mounted()` receives the view node.
- Keep each level's lateral history when zooming deeper and back out, so `back()` matches the router's browser back.
- Keep the background `effects` on the view that becomes the parent after a zoom-out, including per-trigger overrides (it used to lose its filter).
- Add `transitions.animateEffects`: `false` applies background filters at once instead of animating them, which makes zooms much smoother with heavy views.
- Ignore hash entries the router did not write.
- Do not zoom out on swipes that start on text fields, sliders, horizontal scrollers or `[data-no-swipe]`.
- Scale the navigation safety reset with long or staggered transitions.
- Make every driver follow the same curve for a CSS `ease` (shared `cssEasing` helper), support Anime.js v4, pass library ease names through untouched, and apply easing per layer with `stagger`.
- Finish Anime.js, GSAP and Motion transitions at a deadline when the tab is hidden, and ignore late library callbacks.
- Add `animeDriver`, `gsapDriver` and `motionDriver` for bundlers, and types for `zumly/drivers`.
- Stop printing routine no-op messages outside `debug` mode.
- Rewrite the README around the model, add `demos/` and rewrite the Orbit integration guide with Orbit's real API.
- **Breaking:** `lateralNav.mode` defaults to `'always'`: the sibling bar shows whenever there are siblings, also on views that cover the canvas. `mode: 'auto'` keeps the old behaviour.
- Leave a trigger out of the sibling group with `data-sibling="false"` (a settings button in the parent, say).
- The default back button (`depthNav.style: 'button'`) shows a dot in its ring instead of a `‹`, so it no longer looks like the sibling bar's "previous" arrow.
- Name sibling dots by the `data-title` of string views that were never shown, of URL views already in the cache (preloaded or prefetched), and keep the title of any view once it has been shown.

#### [v0.97.0](https://github.com/zumerlab/zumly/compare/v0.92.6...v0.97.0)

> 5 September 2026

- feat: add comprehensive accessibility tests and improve view accessibility handling [`89ed910`](https://github.com/zumerlab/zumly/commit/89ed910a2bdcebcb493f207c71fdb9f8c2822800)
- Reduce navigation DOM work [`8967ec7`](https://github.com/zumerlab/zumly/commit/8967ec7cb2c6dd45a6a944824c29225fa6697afd)
- Optimize view prefetching [`bbe3850`](https://github.com/zumerlab/zumly/commit/bbe3850ac13de44be24bee720b3ed70664f7f2bd)
- Reduce background work in demos [`624f746`](https://github.com/zumerlab/zumly/commit/624f7463f3ce5e136c567a9290464c18bc313af1)
- Reduce driver and cleanup work [`9589589`](https://github.com/zumerlab/zumly/commit/9589589e9e546bac1bf65c5eb9a39a6015774a93)
- Clarify SnapDOM capture and SnapDIFF comparison roles [`7e6c266`](https://github.com/zumerlab/zumly/commit/7e6c266e9b08f56016828f4624053260d707da79)- Avoid discarded prefetch clones, bound the template cache and scan queue, and pause speculative work during navigation.
- Reuse lateral geometry measurements, calculate engine transforms without layout reads in Anime/Motion, and avoid duplicate lateral fades.
- Restore authored content-visibility after transitions and use layout dimensions for resize correction inside scaled containers.
- Reuse navigation controls, stop scanning large forms after the first usable focus target, and reduce teardown allocations.
- Render showcase previews without nested Zumly instances, pause inactive decorative loops and clocks, and rebuild the playground only when slider changes are committed.
- Fix packaged driver/helper imports and remove Git mutations from the build command.
- Wait for complete navigation, prevent overlapping async view loads, and cancel pending work on destroy.
- Keep lateral views centered, align their parent layers and zoom-out targets, and restore lateral history after resize.
- Hide both participating triggers during lateral crossfades to prevent enlarged background labels showing through the views.
- Handle multi-level browser-back navigation without rewriting history during reconciliation.
- Isolate cached view nodes and skip speculative rendering of dynamic views.
- Add `ViewContext.onCleanup()` for component teardown, preserve framework mount containers, and accept DOM nodes from object views.
- Add keyboard activation, background view isolation, focus recovery, and reduced-motion handling.
- Add local commands to verify package exports and run browser tests in Chromium, Firefox, and WebKit.

#### [v0.92.6](https://github.com/zumerlab/zumly/compare/v0.92.5...v0.92.6)

> 26 July 2026

- Fix CSS driver leaving views stuck when animationend loses to the safety timer [`9891bf5`](https://github.com/zumerlab/zumly/commit/9891bf54d3a8299d37bc0aad867d34c7d691eabc)
- Update docs site: siblings section, CommonJS install, version [`c390c06`](https://github.com/zumerlab/zumly/commit/c390c06998dd026bceefbdb994cce338f1acfa3a)

#### [v0.92.5](https://github.com/zumerlab/zumly/compare/v0.92.4...v0.92.5)

> 26 July 2026

- Fix runtime robustness bugs and unify transform parsing [`fd5a507`](https://github.com/zumerlab/zumly/commit/fd5a507ec95c490051505fcfa52dd8373fd7751a)
- Add tests for router plugin and driver helpers [`5385714`](https://github.com/zumerlab/zumly/commit/538571496e71ce51289430398f7f439a994308a6)
- Sync docs and types with actual API [`d4f0e2b`](https://github.com/zumerlab/zumly/commit/d4f0e2b08f75b1ebc57eb82a03e74111df8716ea)
- Fix npm packaging: add CJS build, ship all drivers, prepack [`ceb576a`](https://github.com/zumerlab/zumly/commit/ceb576aaf51cad081dfaffc1d3ee10c7ead29530)
- Remove dead code (threshold, duplicate CSS rule, unused import) [`069272c`](https://github.com/zumerlab/zumly/commit/069272c97894d200417c195badb95e084b125a1d)

#### [v0.92.4](https://github.com/zumerlab/zumly/compare/v0.92.3...v0.92.4)

> 4 July 2026

- Add LLM-friendly documentation links and new reference files [`3934893`](https://github.com/zumerlab/zumly/commit/393489358ab65384bc4a174aca3fd2309df165e4)
- Add new skills: 'new-driver' for custom Zumly transition drivers and 'zumly-guide' for comprehensive application architecture guidance [`c3be7af`](https://github.com/zumerlab/zumly/commit/c3be7afa86350debb00f24c271013d3639991971)
- update styles [`9447cc5`](https://github.com/zumerlab/zumly/commit/9447cc5e03bae9043d7cad57abde33c524ce510d)
- Añadir soporte para la configuración de orden de hermanos en la navegación lateral y mejorar la gestión de desplazamiento del lienzo. [`b255076`](https://github.com/zumerlab/zumly/commit/b255076a7e831837c1b62b60b0de7c61ba693f3e)

#### [v0.92.3](https://github.com/zumerlab/zumly/compare/v0.92.2...v0.92.3)

> 2 April 2026

- Update homepage URL and include 'types' directory in package files [`15dde74`](https://github.com/zumerlab/zumly/commit/15dde74f0f04a53524583c759dcb64d93473d430)
- Add live demo link to README [`9ee3d81`](https://github.com/zumerlab/zumly/commit/9ee3d817caae349177db35255cd6435969a80165)

#### [v0.92.2](https://github.com/zumerlab/zumly/compare/v0.92.1...v0.92.2)

> 2 April 2026

- Refactor navigation UI to separate depth and lateral components [`a5c9ff5`](https://github.com/zumerlab/zumly/commit/a5c9ff587fdb3623f559e686bc3bd1e08becb338)
- update [`77e0592`](https://github.com/zumerlab/zumly/commit/77e0592e6986b7ef0ddd2679689473fe129ce185)
- update for mobile [`cece06b`](https://github.com/zumerlab/zumly/commit/cece06bc47a1508db8e9fa2f0b85314326b45b16)
- update [`02f56ca`](https://github.com/zumerlab/zumly/commit/02f56ca0af2dd41fc20efc571c0f2064f88079e9)
- update [`b070778`](https://github.com/zumerlab/zumly/commit/b070778261039d5fb8289677f0fd30c366876bb1)
- update [`33ae6df`](https://github.com/zumerlab/zumly/commit/33ae6dfa1cc91bac95ce1af3bae3cd027f12dbd1)
- Bumped version [`40ba2c1`](https://github.com/zumerlab/zumly/commit/40ba2c14ca35c1f7bae349e79c04ebb2abfb4fe7)
- update [`62ac232`](https://github.com/zumerlab/zumly/commit/62ac2323efc6f5ad7a73ff519f992c58f4ac29d8)
- Remove redundant navigation removal calls in zoom methods [`ddfc9fb`](https://github.com/zumerlab/zumly/commit/ddfc9fb22015f636163d2bf3bf3dbe76c7dd7be8)
- update [`64e75a9`](https://github.com/zumerlab/zumly/commit/64e75a9a7225dbe3a6bae52c99c931d3bb4a2d07)
- update [`704a5d4`](https://github.com/zumerlab/zumly/commit/704a5d47c6811da37cd1367e0105faaf06bfb802)
- update [`d084fbb`](https://github.com/zumerlab/zumly/commit/d084fbbf00bba898fd9943f8ea87451529685ad3)

#### [v0.92.1](https://github.com/zumerlab/zumly/compare/v0.92.0...v0.92.1)

> 2 April 2026

- update [`3ae4c07`](https://github.com/zumerlab/zumly/commit/3ae4c0770dd657fdf49ac3dc52c6d9ecc11e1aaf)
- Bumped version [`5e7d7f9`](https://github.com/zumerlab/zumly/commit/5e7d7f9bf84fccb3f7ebcd1488ba93c6419c93ab)
- update [`c4cf42e`](https://github.com/zumerlab/zumly/commit/c4cf42e8e0946bb6af0376519b50229ead478c03)
- ad favico [`bccad7f`](https://github.com/zumerlab/zumly/commit/bccad7f8a6327ff56cab9399f9e9781270a6acae)
- update [`faa7d49`](https://github.com/zumerlab/zumly/commit/faa7d49b54ddd395b7ce86dd86d2bd5a8acd5563)
- refactor: improve zoom handling logic in Zumly class [`977910b`](https://github.com/zumerlab/zumly/commit/977910b780528f56137b4dcd7c35e09d4ff3bdfe)
- update [`1aabbb8`](https://github.com/zumerlab/zumly/commit/1aabbb89474c5f3b7b227d09ccf979f54dd75273)
- update [`f38bd3b`](https://github.com/zumerlab/zumly/commit/f38bd3bcac5481fbd6f18326143132c2b71e5255)

#### [v0.92.0](https://github.com/zumerlab/zumly/compare/v0.18.1...v0.92.0)

> 2 April 2026

- feat: destroy(), blockEvents safety timeout, zoom-in rollback; drivers helpers [`29f18e1`](https://github.com/zumerlab/zumly/commit/29f18e1b0a804909aafe5653d0d23ebd0b23a6dd)
- Add new HTML files for Mercedes-Benz Truck Production Line, Assembly Plant, and Mission Control [`61bf26e`](https://github.com/zumerlab/zumly/commit/61bf26e0061fd6219f25afe77f1d0bfb5ce84783)
- docs: split site shell and load views from partials [`d4c9536`](https://github.com/zumerlab/zumly/commit/d4c95362fd2bb9a1863d6d56faef821f558430f0)
- feat(examples): add demo pages and Mercedes line zoom targets [`6740693`](https://github.com/zumerlab/zumly/commit/67406936cf1237fa1d58d843d6e2bf10c5a47c29)
- Add .tgz files to .gitignore to prevent packaging artifacts from being tracked [`52d33ed`](https://github.com/zumerlab/zumly/commit/52d33edf8c7e851f5630760422b753ac9bf8511e)
- docs: add geometry optimization notes and docs landing page [`3ce2add`](https://github.com/zumerlab/zumly/commit/3ce2add3dd305b9070e92dd13b8c0a5a6be97dc0)
- Add new HTML file for Mission Control Orbit view [`58cc888`](https://github.com/zumerlab/zumly/commit/58cc888c53644f9795d360203e322cb4d3efbdb6)
- Add framework integration demo pages (React, Vue, Svelte, Angular) [`0ed14f3`](https://github.com/zumerlab/zumly/commit/0ed14f3e3ae41459ec281fea4e34721649e3aa5c)
- Implement parallax and stagger features in transitions handling [`f8eaa95`](https://github.com/zumerlab/zumly/commit/f8eaa951c167ebb4ebaeba3701bf8b4979fdefb2)
- Add lateral navigation feature with comprehensive tests and HTML example [`a2a7149`](https://github.com/zumerlab/zumly/commit/a2a7149afa3d66814eb41835ff672ae229317b4f)
- feat!: lateral navigation, layout math for zoom-out, remove threshold preview [`e1a615d`](https://github.com/zumerlab/zumly/commit/e1a615dd20f31a793a34e02f4544e40f7a37a23e)
- Add programmatic navigation API tests and HTML example [`3954349`](https://github.com/zumerlab/zumly/commit/39543497e18e2e9dd612a6bd5d53dfdc523c45bf)
- Implement resize correction feature with tests and documentation updates [`057f9ff`](https://github.com/zumerlab/zumly/commit/057f9ffa6ad324a30f7035bf5a42dc8d1f03b39e)
- feat: lateral nav modes and configurable nav bar position [`070d3c8`](https://github.com/zumerlab/zumly/commit/070d3c8cee446df1eb3ba88b1c4ca3c186045110)
- test: cover geometry helpers, lateral nav options, and lateral clicks [`8a6059d`](https://github.com/zumerlab/zumly/commit/8a6059d00e548e99ef7d9000753dcaca135caf28)
- Bumped version [`c7c8a25`](https://github.com/zumerlab/zumly/commit/c7c8a25eee8a9769794aa5d50bc15ddd7cc74249)
- Add geometry helper functions and corresponding tests [`5df1caf`](https://github.com/zumerlab/zumly/commit/5df1caf0244cf87a7ebe7644e141372b09f994c7)
- Add snapshot management for zoom transitions [`8d03cd2`](https://github.com/zumerlab/zumly/commit/8d03cd2aabf15c1d440a8c1b2fb4ba4b1b6e5574)
- Add TypeScript type definitions for public API and driver helpers [`d85d1ce`](https://github.com/zumerlab/zumly/commit/d85d1cec6a95a290dde16c1afcefdcb4546224b1)
- feat: plugin API and hash router [`2751de3`](https://github.com/zumerlab/zumly/commit/2751de3c7b139c68357f521ae827330c7700b9d6)
- Add WAAPI transition driver tests and enhance functionality [`5f9b685`](https://github.com/zumerlab/zumly/commit/5f9b6852045fad331541b66945d2c01e8c6efcce)
- Add tests for ViewPrefetcher and ViewCache functionality [`712b4cb`](https://github.com/zumerlab/zumly/commit/712b4cb5a9f3af9cdf856516334e09f704a77a3c)
- Implement computeLastViewEndTransform and enhance snapshot handling [`7a6b575`](https://github.com/zumerlab/zumly/commit/7a6b57598af456332af4eed59e9b8f6613f0b832)
- Enhance zoom transitions with new hideTrigger feature and deferred rendering [`d2d91a0`](https://github.com/zumerlab/zumly/commit/d2d91a0b924898395f4057a4cc66e9e06f124d88)
- Add CSS transition driver tests and enhance functionality [`6632c65`](https://github.com/zumerlab/zumly/commit/6632c6575e659e8395b13d353f5602be0a3871aa)
- Enhance utils tests for checkParameters function [`76185d3`](https://github.com/zumerlab/zumly/commit/76185d33dee6a5f58623b8a166d29d89f4f4c441)
- Implement view rendering pipeline with new utility functions [`413d396`](https://github.com/zumerlab/zumly/commit/413d396682d87fa158853a15335ea51cb9fb4029)
- docs: update README and driver API documentation for clarity and performance [`8b74ba4`](https://github.com/zumerlab/zumly/commit/8b74ba4a45507ab2d7bbb7006ac5896a3b79384f)
- Enhance validation in Zumly and utils [`6dc485a`](https://github.com/zumerlab/zumly/commit/6dc485a58928d1d41daadb6c0cf277a02f84ae92)
- Enhance Zumly class with lifecycle hooks and focus management [`7f84c1d`](https://github.com/zumerlab/zumly/commit/7f84c1dc3986f8be3af206fe551e7d0ef63904e4)
- Add depth navigation UI with zoom-out button and level indicator [`a4d3ad9`](https://github.com/zumerlab/zumly/commit/a4d3ad9ed9aa6b432806946ef4e7427d321498b5)
- Enhance lateral navigation with keepAlive functionality [`7409c57`](https://github.com/zumerlab/zumly/commit/7409c5747c2dbbb10b8794d43573e0d2e02c3596)
- Add tests for prefetching behavior in Zumly [`50abf49`](https://github.com/zumerlab/zumly/commit/50abf49d2c34c0dfadea661a32318dab777be9e0)
- Update README.md and enhance view rendering documentation [`d130b68`](https://github.com/zumerlab/zumly/commit/d130b689b80c2ddbb3a06fcd232a6129d9d24017)
- refactor: update lateral navigation tests to reflect unified nav UI changes [`056f899`](https://github.com/zumerlab/zumly/commit/056f89965ee56744ec25ae38c33088bc3bc441c4)
- Update README.md and tests to reflect changes in transitions handling [`a0e85be`](https://github.com/zumerlab/zumly/commit/a0e85be83c529cadf32539ed914c5b8b678d68ed)
- Add framework integration guide to README [`2108763`](https://github.com/zumerlab/zumly/commit/2108763a5b84bc299c67bb6e29e7eda4f4411ed5)
- Update content visibility handling and enhance zoom functionality [`48e277a`](https://github.com/zumerlab/zumly/commit/48e277a827c71f57af18ff0c7f19bd213d664ae4)
- update [`385cfe3`](https://github.com/zumerlab/zumly/commit/385cfe3370551b136129c63e00916971023d2a28)
- Enhance ViewCache functionality and tests [`1670334`](https://github.com/zumerlab/zumly/commit/1670334ae739fb90538c7214294aedc502ea6982)
- Add keepAlive feature to lateral navigation demo [`0d3628a`](https://github.com/zumerlab/zumly/commit/0d3628acc187967aee89181823d1792bdf2deb10)
- Update CONTRIBUTING.md, README.md, and documentation for transition drivers [`4dfe2dd`](https://github.com/zumerlab/zumly/commit/4dfe2dd2849398e7e81ec252b3e421158fbac718)
- Enhance README with new transition options and per-trigger attributes [`4defa4b`](https://github.com/zumerlab/zumly/commit/4defa4b8562d03ddd2d6c1bbd911b72b281dda39)
- Add framework wrappers and TypeScript definitions to roadmap [`f421b54`](https://github.com/zumerlab/zumly/commit/f421b54f91bcd06af44df8208cc2c6e8ee6cce11)
- Enhance README.md to provide a clearer overview of Zumly's purpose and features. Updated descriptions to emphasize its role as a hierarchical zoom navigation engine, detailing its use cases and distinguishing it from freeform zooming systems. Added a new section outlining what Zumly is and is not, improving clarity for potential users. [`2acfd9e`](https://github.com/zumerlab/zumly/commit/2acfd9ea3f6bedd4ccff323db0cdf548c297b39e)
- Improve wheel zoom-out: leading-edge trigger and preventDefault [`670e2e2`](https://github.com/zumerlab/zumly/commit/670e2e27fb458241810de60a9b5d30357346b051)
- Add configurable inputs option to enable/disable interaction types [`736e459`](https://github.com/zumerlab/zumly/commit/736e4594b4359fac44c64004da66b64305941278)
- Add Spain view with new CSS styles and update views configuration [`0fd3f27`](https://github.com/zumerlab/zumly/commit/0fd3f27b87d90e09c1ca60c6d9eef18c5cc57278)
- Enhance CSS styles and improve accessibility in view handling [`56c2382`](https://github.com/zumerlab/zumly/commit/56c23820338940247d75cfdbb28380ee25997c26)
- Refactor view caching and enhance accessibility in view prefetching [`4359509`](https://github.com/zumerlab/zumly/commit/43595092f089cd50c55627a01c2a90885f90be1a)
- Document transition physics and depth effects in roadmap [`d11f59d`](https://github.com/zumerlab/zumly/commit/d11f59d8be9f006d08050e1ee833f3497a6b98e9)
- Refactor tests to remove deprecated storedPreviousScale and fix typo in event handler [`57b6c23`](https://github.com/zumerlab/zumly/commit/57b6c2381a62f64165b5bf98f153939d9e1127f2)
- Refactor content visibility handling in CSS and JavaScript [`a25d9de`](https://github.com/zumerlab/zumly/commit/a25d9deb84e1ea5b0ef85007ea4cee27b8bc8f49)
- Enhance Zumly class with cover and stagger options for transitions [`643689c`](https://github.com/zumerlab/zumly/commit/643689c309b7ff24ead83fe997a90a2172ecd349)
- Update roadmap documentation to reflect completion of lateral navigation feature [`b2ab821`](https://github.com/zumerlab/zumly/commit/b2ab8215ea03170948d71902cbf9cd1cb6b37cf0)
- chore(dev): serve repository root with local serve config [`a32b423`](https://github.com/zumerlab/zumly/commit/a32b423684dc425d6544ad2e6b84a805ddfef195)
- Add keepAlive option to TypeScript definitions for transitions and lateral navigation [`7288229`](https://github.com/zumerlab/zumly/commit/728822943b51891acb11b065e43106fe137320a1)
- Update .gitignore to include new directories for Claude and VSCode [`490c194`](https://github.com/zumerlab/zumly/commit/490c19479fc980246fd307e7be604001c3911a41)
- Fix clicks inside current view triggering unintended zoom-out [`d136e7b`](https://github.com/zumerlab/zumly/commit/d136e7b107b79d569eaed09f426e394024c857f1)
- Update .gitignore to include __screenshots__ directory and ensure *.tgz files are ignored [`ee6d100`](https://github.com/zumerlab/zumly/commit/ee6d100acf6e6dd819640c32cc59dd84060a385d)
- build: use entry-esm.js for ESM bundle [`16880ab`](https://github.com/zumerlab/zumly/commit/16880ab4d76f5c59e063fb5a1d4f58426499d692)
- Update README.md to clarify that Zumly is under active development and not yet ready for production, encouraging experimentation with its features. [`e55b0a9`](https://github.com/zumerlab/zumly/commit/e55b0a92615231b9d3e7d6ffce654c568feb6ad3)
- Update CodePen link in README [`cd5ddbf`](https://github.com/zumerlab/zumly/commit/cd5ddbf70e12b1bfc8312dce8aa7de96fa854fd7)
- Add .tgz to gitignore [`e910784`](https://github.com/zumerlab/zumly/commit/e9107844021cae9118b335071546674cba536fed)
- update [`76102bb`](https://github.com/zumerlab/zumly/commit/76102bb5f7339843d89fe515b665eec34885e2fa)
- docs: add Zumly logo image to documentation [`1c51b82`](https://github.com/zumerlab/zumly/commit/1c51b821953efd1c2af8d6bacbae566f8a7bd54f)

#### [v0.18.1](https://github.com/zumerlab/zumly/compare/v0.18.0...v0.18.1)

> 18 March 2026

- Update README.md to clarify loading instructions for Zumly CSS and JS bundles. Added alternative CDN links for easier access. [`96498ca`](https://github.com/zumerlab/zumly/commit/96498ca530258d5328039aaa2f27e65ba16341fe)

#### [v0.18.0](https://github.com/zumerlab/zumly/compare/v0.9.11...v0.18.0)

> 18 March 2026

- Toma mate [`#17`](https://github.com/zumerlab/zumly/pull/17)
- Remove Rollup, Add Zumerbox devtools [`2ad2815`](https://github.com/zumerlab/zumly/commit/2ad2815f517214ecfd3a3040d6abcde8025091c1)
- Fix publish [`9697bc2`](https://github.com/zumerlab/zumly/commit/9697bc24593c776fdc30793e6e59b74186b620b0)
- Zoom transition optimization [`d3143fa`](https://github.com/zumerlab/zumly/commit/d3143fa0c0aa375a9d4d21898e6d1058653f9b68)
- Add esbuild configuration for building and bundling Zumly library [`ee9dc75`](https://github.com/zumerlab/zumly/commit/ee9dc7533dab817b7019165cda8c09dfef2034cf)
- simplify public demo by removing nested dist [`f0702b5`](https://github.com/zumerlab/zumly/commit/f0702b52a1c84a0ac30d3ebd4fb8c06f7cb719db)
- Add transition driver support to Zumly [`cb07ab2`](https://github.com/zumerlab/zumly/commit/cb07ab20cd34d1f1a0ed145570b8d62e26ad6d07)
- Add support for module type in package.json, enhance testing scripts, and introduce view caching and prefetching features [`e198e45`](https://github.com/zumerlab/zumly/commit/e198e452355fc0e1c6b67dd0ddc2bf6b58debccf)
- update [`bc752a6`](https://github.com/zumerlab/zumly/commit/bc752a68fb1182905251c5f755c7a8b3612691be)
- Add support for additional transition drivers in Zumly [`e6121b7`](https://github.com/zumerlab/zumly/commit/e6121b74e66be8b31d9c148aaf19656f0aa7247a)
- zoom animation optimization WIP [`8eb9da7`](https://github.com/zumerlab/zumly/commit/8eb9da74478dcc20f91b875243cfee585018844a)
- Add initial demo page for Zumly with transition driver selection [`464e651`](https://github.com/zumerlab/zumly/commit/464e6511ef2b8d1be33eabc00a3c9b4974ea6064)
- update [`b4d7b87`](https://github.com/zumerlab/zumly/commit/b4d7b878a3b7e53413222fa22dbc6b3e82007be7)
- update [`fcf6447`](https://github.com/zumerlab/zumly/commit/fcf644769fd4ddef64098de1414a3f55fd7695a4)
- Revise README.md for improved clarity and accuracy, updating library description, installation instructions, and usage examples. Emphasize active development status and usability in production, while enhancing formatting and structure for better readability. [`6d391e3`](https://github.com/zumerlab/zumly/commit/6d391e3c70bf5cdbddaafadfc573639c64abac17)
- Refine README.md for clarity and updated instructions [`8be02f4`](https://github.com/zumerlab/zumly/commit/8be02f45c5b76b76ee1ab0b2df20d4f44d9281b3)
- Add helloWorld demo page for Zumly showcasing transition drivers [`f17ef13`](https://github.com/zumerlab/zumly/commit/f17ef13761a222928fab7d56ae65cfdbb67ca25c)
- Enhance WAAPI transition handling in zoom animations [`69b0bef`](https://github.com/zumerlab/zumly/commit/69b0bef7ccf505bda7f3cdf45050965bcbfaed34)
- Update README.md links to new roadMap.md and add roadMap.md for improvement topics and analysis [`20fa79b`](https://github.com/zumerlab/zumly/commit/20fa79b118d14977200a2ca1f3a242f701638cdb)
- Add dev to-do comments [`a32d2f0`](https://github.com/zumerlab/zumly/commit/a32d2f003b7f754a373e90be5fad6a3bd2155982)
- Update index.html [`4354b16`](https://github.com/zumerlab/zumly/commit/4354b16cdd8061c194a164f9422a7be59a22ee47)
- Enhance none-transition driver for improved view visibility during zoom animations [`76d9976`](https://github.com/zumerlab/zumly/commit/76d9976e023570714753668af4baaedac939439f)
- Update README.md [`e12b7f9`](https://github.com/zumerlab/zumly/commit/e12b7f933a2f50c276a41cbae6dd2cf0cff4129d)
- Update README.md [`8aea923`](https://github.com/zumerlab/zumly/commit/8aea923eda31bc0f920ad287bf122d3093e53559)
- update [`72aa93b`](https://github.com/zumerlab/zumly/commit/72aa93b19009e90b43510288bf821750e91f7575)

#### [v0.9.11](https://github.com/zumerlab/zumly/compare/v0.9.10...v0.9.11)

> 16 December 2021

- chore(release): 0.9.11 [`770e0ec`](https://github.com/zumerlab/zumly/commit/770e0ec4a2683b84bcd1e7595497e0ba4bff270b)

#### [v0.9.10](https://github.com/zumerlab/zumly/compare/v0.9.9...v0.9.10)

> 15 December 2021

- Svelte component classes as views [`#7`](https://github.com/zumerlab/zumly/pull/7)
- Typo "navegation" [`#2`](https://github.com/zumerlab/zumly/pull/2)
- Typo fix 'sature' -&gt; 'saturate' [`#1`](https://github.com/zumerlab/zumly/pull/1)
- Closes #3 [`#3`](https://github.com/zumerlab/zumly/issues/3)
- Create CODE_OF_CONDUCT.md [`933c110`](https://github.com/zumerlab/zumly/commit/933c1103fba1c92de07fec4af3fe07c79f4f86f3)
- Update issue templates [`676ff3e`](https://github.com/zumerlab/zumly/commit/676ff3e058c9067fe13b22bca66976a37e944d3c)
- WIP: Svelte comp. constructors as views [`a0c910f`](https://github.com/zumerlab/zumly/commit/a0c910fd9ba41acc6493ea9c4f0a83c985b70da3)
- Create CONTRIBUTING.md [`4e8452c`](https://github.com/zumerlab/zumly/commit/4e8452c3950cafb54699c35aa113b3937dbdfa67)
- Since Svelte comps get wrapped in a div, try removing parent on zoomout [`94b2e0d`](https://github.com/zumerlab/zumly/commit/94b2e0d06c5cd5d1f6e9175f53c5b613fc3458c3)
- Add `componentContext` parameter used when initialising svelte comps [`9454db0`](https://github.com/zumerlab/zumly/commit/9454db0bf7f9c05fa0cf31d34151cbb07e2b0007)
- Fix instantiation and mounting of Svelte components [`652abdc`](https://github.com/zumerlab/zumly/commit/652abdcd70eb52713e02558ddc1913809541af18)
- Update README.md [`c824892`](https://github.com/zumerlab/zumly/commit/c824892f66ff98fc422e7a14e1c4febabee17d56)
- Propagate all data attributes as props to Svelte components [`96f5516`](https://github.com/zumerlab/zumly/commit/96f55165b3d3d2d78415b1803513dfd71c5ca70f)
- Update readme-template.md [`174516c`](https://github.com/zumerlab/zumly/commit/174516c0dd0fba18ecf9e2b43f9d48386fb28132)
- chore(release): 0.9.10 [`4c6ca7b`](https://github.com/zumerlab/zumly/commit/4c6ca7be953904ce48cff3d52c09fbbb56115c0f)
- Update readme-template.md [`6c78b19`](https://github.com/zumerlab/zumly/commit/6c78b19bb110f368b4dd2f1fb2d7c1c419bacdea)
- Update README.md [`29d9c6c`](https://github.com/zumerlab/zumly/commit/29d9c6c28ada49af6aa2fbf171abd43ac730040b)
- Fix call to renderView() after adding a parameter [`dbc7e03`](https://github.com/zumerlab/zumly/commit/dbc7e0390f68d094ea3cff12279119bd253a6b10)
- Typo: navegation. Thanks @sabiqovsky [`fcd91da`](https://github.com/zumerlab/zumly/commit/fcd91da5955a859cf60f16e14c8b0a753e01db47)
- Update readme-template.md [`84af1bb`](https://github.com/zumerlab/zumly/commit/84af1bbd8149f897d0bd0948420560c4e0310273)
- Update README.md [`bfc1b7e`](https://github.com/zumerlab/zumly/commit/bfc1b7e3a84bde5694d0ad8e7417d885947d1437)
- Update README.md [`619d50a`](https://github.com/zumerlab/zumly/commit/619d50a633a37955938fd30417651f8769dd5c4c)
- Update readme-template.md [`81b1bfc`](https://github.com/zumerlab/zumly/commit/81b1bfc69652c99c82f09d7d4a3d97862fb11422)
- readme-template sature -&gt; saturate typo [`600a983`](https://github.com/zumerlab/zumly/commit/600a9835c60df5a3a32bdc9326aa61f770d13245)
- README sature -&gt; saturate typo [`342ef30`](https://github.com/zumerlab/zumly/commit/342ef30682f8afdd68041c87d39ad0eaec1362bb)
- Wrapper div for Svelte components gets z-view class [`7cbba8b`](https://github.com/zumerlab/zumly/commit/7cbba8ba8a9e5ff389f00aa63dcc79b273aa05cf)
- Rename CODE_OF_CONDUCT.md to .github/CODE_OF_CONDUCT.md [`3b82fd4`](https://github.com/zumerlab/zumly/commit/3b82fd4e625519438fa69b1777ea00c8c350b277)

#### [v0.9.9](https://github.com/zumerlab/zumly/compare/v0.9.8...v0.9.9)

> 19 July 2020

- chore: 🤖 fix [`73fda12`](https://github.com/zumerlab/zumly/commit/73fda1253815d96f9ebc5f0420c507946dbd6ed9)
- chore version [`da1b109`](https://github.com/zumerlab/zumly/commit/da1b10933197890e4ba961ecf2c29c02a722f045)
- "chore(release): 0.9.9" [`27eba30`](https://github.com/zumerlab/zumly/commit/27eba3096b9756f5ea79f4423fbb606645bc1bbe)

#### [v0.9.8](https://github.com/zumerlab/zumly/compare/v0.9.7...v0.9.8)

> 19 July 2020

- chore: 🤖 add dev dependency [`1984bfc`](https://github.com/zumerlab/zumly/commit/1984bfc22a4e43936b694208b929692b43070cb2)
- refactor: 💡 optimize renderView() [`812cd41`](https://github.com/zumerlab/zumly/commit/812cd41a11438b3db7168bb9d5bcb2379f04e4be)
- refactor: 💡 optimize css style [`ac6b205`](https://github.com/zumerlab/zumly/commit/ac6b205b5849e8a83c259fa0268edc20196c4a66)
- "chore(release): 0.9.8" [`0a3cc49`](https://github.com/zumerlab/zumly/commit/0a3cc491d53c470540a4bf9642bfda7b98f06256)

#### [v0.9.7](https://github.com/zumerlab/zumly/compare/v0.9.6...v0.9.7)

> 16 July 2020

- test: 💍 add unit tests [`e441f9b`](https://github.com/zumerlab/zumly/commit/e441f9bd54f79ff2ea922fa80ba52de17c5dfe81)
- chore: 🤖 add umd format for using zumly without es6 modules [`1b00abb`](https://github.com/zumerlab/zumly/commit/1b00abb8374c1f8b5a461889c5d49385062e3f87)
- "chore(release): 0.9.7" [`eddf8b0`](https://github.com/zumerlab/zumly/commit/eddf8b0e42b3f5fcd2e0266429918ba61adde61e)
- fix: 🐛 disable transform string to loweCase [`df92e42`](https://github.com/zumerlab/zumly/commit/df92e42e9a9d8819bc8140fbc02de7b72c04bda7)

#### [v0.9.6](https://github.com/zumerlab/zumly/compare/v0.9.5...v0.9.6)

> 14 July 2020

- chore: 🤖 split rollup config in prod and dev [`a802888`](https://github.com/zumerlab/zumly/commit/a8028880e4069cf728965cbdc63f37da2a1c9c5a)
- test: 💍 add jest basic test (wip) [`6ff82fe`](https://github.com/zumerlab/zumly/commit/6ff82feac5275ce1b9a746eafbabcdb2ea92ba9f)
- Fix urls [`0f1eb0f`](https://github.com/zumerlab/zumly/commit/0f1eb0f0753684210838a9f66543a6738fb29b62)
- docs: ✏️ fix spaces [`c3163d2`](https://github.com/zumerlab/zumly/commit/c3163d24dd40fa2a6ff0e64d78824671ac24d696)
- fix: 🐛 validate() [`308ea9a`](https://github.com/zumerlab/zumly/commit/308ea9a0489a6e99886dc94e1d7289a728bf9d99)
- "chore(release): 0.9.6" [`83e2b80`](https://github.com/zumerlab/zumly/commit/83e2b8069edfd9ba700e2d801d650e4ee7d2effb)

#### [v0.9.5](https://github.com/zumerlab/zumly/compare/v0.9.4...v0.9.5)

> 13 July 2020

- chore: 🤖 add standard-version for releasing [`ec238e4`](https://github.com/zumerlab/zumly/commit/ec238e4555cadf4a64f1afedaef5d14a62708416)
- chore: 🤖 minir fixes [`4ecbc69`](https://github.com/zumerlab/zumly/commit/4ecbc69c07cd6f9fbcb38654883d47df3bbcc6fb)
- "chore(release): 0.9.5" [`ccf59c1`](https://github.com/zumerlab/zumly/commit/ccf59c16d2610d1748bedfeea39d1a2970b5ca0e)
- chore(release): 0.9.5 [`00394a7`](https://github.com/zumerlab/zumly/commit/00394a7240589b03bf5e08ce9203ced83c0c511b)
- "chore(release): 0.9.5" [`8a49ae6`](https://github.com/zumerlab/zumly/commit/8a49ae6985347c84d94765cc478df698172d81df)
- "chore(release): 0.9.6" [`ac73455`](https://github.com/zumerlab/zumly/commit/ac734555239bbd94c1f2c61e409779ce253b73b0)

#### [v0.9.4](https://github.com/zumerlab/zumly/compare/v0.9.3...v0.9.4)

> 13 July 2020

- docs: ✏️ Add basic usage info [`98e2faa`](https://github.com/zumerlab/zumly/commit/98e2faa93c799675b873eb99e78a66904c9c859d)
- chore(release): 0.9.4 [`6ff2ee1`](https://github.com/zumerlab/zumly/commit/6ff2ee17c5086a060181e1ed17621dd5f4912f4e)

#### [v0.9.3](https://github.com/zumerlab/zumly/compare/v0.9.2...v0.9.3)

> 13 July 2020

- chore: 🤖 Tidy up dev environment [`bf4f351`](https://github.com/zumerlab/zumly/commit/bf4f351c13fe80846cce8fc96e99dc89ad614736)
- chore(release): 0.9.3 [`f7d9284`](https://github.com/zumerlab/zumly/commit/f7d9284015bbd7104cb808dd4de4084166fe0743)

#### [v0.9.2](https://github.com/zumerlab/zumly/compare/v0.9.1...v0.9.2)

> 11 July 2020

- fix: 🐛 gestures, render function, validator. Add new demo also [`88b308f`](https://github.com/zumerlab/zumly/commit/88b308f0e15ac6f93fd85d55b8ae663552b60b37)
- chore(release): 0.9.2 [`8feb3d9`](https://github.com/zumerlab/zumly/commit/8feb3d94f84cedce21fc9819119714250cfc27d8)

#### [v0.9.1](https://github.com/zumerlab/zumly/compare/v0.9.0...v0.9.1)

> 27 June 2020

- refactor: 💡 clean up code [`506cf5d`](https://github.com/zumerlab/zumly/commit/506cf5d3f65055c6148a8daeaed30e903cc0b66c)
- fix: 🐛 touchs events on mobile [`8b8da5b`](https://github.com/zumerlab/zumly/commit/8b8da5b652d75acc1da8c8ec66a50d118cb5fcfd)
- chore(release): 0.9.1 [`3c2b3db`](https://github.com/zumerlab/zumly/commit/3c2b3db5924abf0b220d13519ba2cc7185cd5640)

#### [v0.9.0](https://github.com/zumerlab/zumly/compare/v0.8.0...v0.9.0)

> 27 June 2020

- feat: 🎸 add user parameters validation and setting [`f7ebee1`](https://github.com/zumerlab/zumly/commit/f7ebee19e728056f089c52dff1e7735fb0cc1876)
- chore(release): 0.9.0 [`0fad6b7`](https://github.com/zumerlab/zumly/commit/0fad6b7a6d07327d2a0a351e547864c4c3cab0a9)

#### [v0.8.0](https://github.com/zumerlab/zumly/compare/v0.7.1...v0.8.0)

> 25 June 2020

- feat: 🎸 Add notifications & tracing events [`35d074d`](https://github.com/zumerlab/zumly/commit/35d074da534c0618273d2b3dec0c58d25206985c)
- chore: 🤖 minor updates [`9c4cb9e`](https://github.com/zumerlab/zumly/commit/9c4cb9ef8a6e35145c41c31872c669c8f7ad919a)
- refactor: 💡 Improve notifications [`5bc1580`](https://github.com/zumerlab/zumly/commit/5bc1580e37451cba8a054705a950a7811c9f5f8d)
- chore: 🤖 minor changes [`062a8c3`](https://github.com/zumerlab/zumly/commit/062a8c3e29b2f1d8da7d073babe33f4f513fd1cc)
- chore(release): 0.8.0 [`d80b7aa`](https://github.com/zumerlab/zumly/commit/d80b7aa8d23aeeb9499d1dcabe29ac3f745369d6)

#### [v0.7.1](https://github.com/zumerlab/zumly/compare/v0.7.0...v0.7.1)

> 24 June 2020

- refactor: 💡 change .class names to avoid third party conflicts [`392963d`](https://github.com/zumerlab/zumly/commit/392963d9b0863a0ed9fcd5abfa9ff5f396fcd73f)
- chore(release): 0.7.1 [`dc156f1`](https://github.com/zumerlab/zumly/commit/dc156f1d22c69cfab44d1deb6753f3154073732f)

#### [v0.7.0](https://github.com/zumerlab/zumly/compare/v0.6.0...v0.7.0)

> 23 June 2020

- feat: 🎸 Major update [`6f5c81b`](https://github.com/zumerlab/zumly/commit/6f5c81bf7af86ace5c00be0234448496a095e58d)
- chore(release): 0.7.0 [`a9941c3`](https://github.com/zumerlab/zumly/commit/a9941c3be48d8a06f8ca09118003a7c78ea12a57)

#### [v0.6.0](https://github.com/zumerlab/zumly/compare/v0.5.0...v0.6.0)

> 22 April 2020

- feat: 🎸 add method to decide how tocope with different shapes [`03e12cb`](https://github.com/zumerlab/zumly/commit/03e12cb7375f2b31ba2c8260c098ac871345774d)
- chore(release): 0.6.0 [`3108d6a`](https://github.com/zumerlab/zumly/commit/3108d6a5c80000a471b291e32ccdd87e793ff28a)

#### [v0.5.0](https://github.com/zumerlab/zumly/compare/v0.4.0...v0.5.0)

> 14 April 2020

- feat: 🎸 Allows custom parametres for duration, ease and filters [`a8a538d`](https://github.com/zumerlab/zumly/commit/a8a538d36942747d670b2e826173443882ae52ba)
- chore(release): 0.5.0 [`21a8646`](https://github.com/zumerlab/zumly/commit/21a864626b0189c4434b6160ac1e83a693c905d6)
- fix: 🐛 Fix instance id [`c600871`](https://github.com/zumerlab/zumly/commit/c6008714e040dbae414f6c883faeac31541b2808)

#### [v0.4.0](https://github.com/zumerlab/zumly/compare/v0.3.6...v0.4.0)

> 13 April 2020

- feat: 🎸 zoom now accepts irregular shapes [`7bd3f24`](https://github.com/zumerlab/zumly/commit/7bd3f242bc362f1348f2b2f6e87983bb961d7cbf)
- chore(release): 0.4.0 [`42550f6`](https://github.com/zumerlab/zumly/commit/42550f65971d27909a8e71202946f0051bebcabf)

#### [v0.3.6](https://github.com/zumerlab/zumly/compare/v0.3.5...v0.3.6)

> 6 April 2020

- refactor: 💡 Big code refactor. Not working on Safari [`eb08adc`](https://github.com/zumerlab/zumly/commit/eb08adce3b7fdc08b422b40f3e14f46abbf96506)
- refactor: 💡 Some code refactoring [`345a56a`](https://github.com/zumerlab/zumly/commit/345a56a7bd03c7c80c8c30f3f7af7d0cfd6883c5)
- docs: ✏️ Basic info about Zumly [`e2e4afa`](https://github.com/zumerlab/zumly/commit/e2e4afa171960233dece4be9bb87ba612fcd394f)
- chore(release): 0.3.6 [`cc1d971`](https://github.com/zumerlab/zumly/commit/cc1d971f220d3cc5c1da1c35bae5cabceca0fa85)

#### [v0.3.5](https://github.com/zumerlab/zumly/compare/v0.3.4...v0.3.5)

> 2 April 2020

- fix: 🐛 Fixes a bug related to previous view scales [`777f1b8`](https://github.com/zumerlab/zumly/commit/777f1b8a6be5b634fb1a5454e46c1c2c4b5eeca0)
- chore(release): 0.3.5 [`cd94f2f`](https://github.com/zumerlab/zumly/commit/cd94f2fca461ad4f4cb7ac374beb84451f5ca804)

#### [v0.3.4](https://github.com/zumerlab/zumly/compare/v0.3.3...v0.3.4)

> 1 April 2020

- fix: 🐛 Zumly's multiple instances almost ready! [`d72d8c6`](https://github.com/zumerlab/zumly/commit/d72d8c64351550860a016dd445cce4f1870bc9df)
- fix: 🐛 Allows mutiple Zumly's instances [`4f4bb55`](https://github.com/zumerlab/zumly/commit/4f4bb55caf38ada7909a7c84eec46e899b5a45e9)
- chore(release): 0.3.4 [`4f1347c`](https://github.com/zumerlab/zumly/commit/4f1347c83445768d154e50f3257501950669c5b2)

#### [v0.3.3](https://github.com/zumerlab/zumly/compare/v0.3.2...v0.3.3)

> 30 March 2020

- fix: 🐛 Fix scale, different zoomable size & last view issues [`efca9d9`](https://github.com/zumerlab/zumly/commit/efca9d92fb5023e337a7c8c6f32554765ac0ecdd)
- chore(release): 0.3.3 [`8575021`](https://github.com/zumerlab/zumly/commit/85750216f4394398134a5132c89a6673db8be573)

#### [v0.3.2](https://github.com/zumerlab/zumly/compare/v0.3.1...v0.3.2)

> 29 March 2020

- perf: ⚡️ Big speed and smoothness improvments! [`fa24ebc`](https://github.com/zumerlab/zumly/commit/fa24ebc1aad70ddc475002f4213b3c47ae039384)
- chore(release): 0.3.2 [`0b2cbb3`](https://github.com/zumerlab/zumly/commit/0b2cbb3563e4333367cf40642e91d9eee5688573)

#### [v0.3.1](https://github.com/zumerlab/zumly/compare/v0.3.0...v0.3.1)

> 29 March 2020

- perf: ⚡️ Improves zoom out animations in all major browsers [`3f6b48e`](https://github.com/zumerlab/zumly/commit/3f6b48ebe1e96977db6d6860db54bc266188bf9e)
- chore(release): 0.3.1 [`b4e42f8`](https://github.com/zumerlab/zumly/commit/b4e42f837c454211872d027b94bedb13ca30cc32)

#### [v0.3.0](https://github.com/zumerlab/zumly/compare/v0.2.6...v0.3.0)

> 28 March 2020

- fix: 🐛 Reorder layers [`f68115d`](https://github.com/zumerlab/zumly/commit/f68115df3038b65b7a70c1e283ad9295b2a1eeb8)
- feat: 🎸 Add fade in out animations & delete obsolete styles [`f11368d`](https://github.com/zumerlab/zumly/commit/f11368d8c62314d8041788312175da044d57e3cc)
- chore(release): 0.3.0 [`ab10de8`](https://github.com/zumerlab/zumly/commit/ab10de812ee169bcdeff56d6f7f6a90667c2c4ca)
- fix: 🐛 Change a bit the index.html demo code [`db06353`](https://github.com/zumerlab/zumly/commit/db063530f2726fa7419d77f3c499ff2ff8bb71ba)

#### [v0.2.6](https://github.com/zumerlab/zumly/compare/v0.2.5...v0.2.6)

> 16 March 2020

- chore(release): 0.2.6 [`42260b6`](https://github.com/zumerlab/zumly/commit/42260b6c146f0910235aef7ac05754b3276d9e39)
- fix: 🐛 Remove previous zoomable active to prevent inconsistence [`5a937ba`](https://github.com/zumerlab/zumly/commit/5a937ba4f9e8b4a630717102e800eee172fb646d)

#### [v0.2.5](https://github.com/zumerlab/zumly/compare/v0.2.4...v0.2.5)

> 16 March 2020

- chore(release): 0.2.5 [`8226bb4`](https://github.com/zumerlab/zumly/commit/8226bb45ab19da2a366d72c4ce71c256f1a1a832)
- perf: ⚡️ add meta viewport [`a95b4ac`](https://github.com/zumerlab/zumly/commit/a95b4acd6ce26587eae2c24522faae343fcda6af)

#### [v0.2.4](https://github.com/zumerlab/zumly/compare/v0.2.3...v0.2.4)

> 16 March 2020

- chore: 🤖 Optimice rollup and add new features [`7445ac2`](https://github.com/zumerlab/zumly/commit/7445ac2bcaba4341c90ad074bd0774a83f8a25e1)
- chore(release): 0.2.4 [`c5f6f74`](https://github.com/zumerlab/zumly/commit/c5f6f7462c80e4fe731dc9ff40baf330637a834f)

#### [v0.2.3](https://github.com/zumerlab/zumly/compare/v0.2.2...v0.2.3)

> 15 March 2020

- perf: optimice animation [`c0b1a66`](https://github.com/zumerlab/zumly/commit/c0b1a662193e29e9deb1b5d7e483a990c382d675)
- chore(release): 0.2.3 [`36af3fd`](https://github.com/zumerlab/zumly/commit/36af3fd2c67a0ece31db3aba8d8553edd7e317d0)

#### [v0.2.2](https://github.com/zumerlab/zumly/compare/v0.2.1...v0.2.2)

> 12 March 2020

- fix: zoomOut method done!! [`a398079`](https://github.com/zumerlab/zumly/commit/a3980794379567bdee2e06100ccc1ed2f93fc116)
- chore(release): 0.2.2 [`cee6e99`](https://github.com/zumerlab/zumly/commit/cee6e99c67567e094bed35d6709adf743098e42c)

#### [v0.2.1](https://github.com/zumerlab/zumly/compare/v0.2.0...v0.2.1)

> 12 March 2020

- fix: 🐛 mejora snapshoot de estados de vistas, avanza en zoomOut [`29a933c`](https://github.com/zumerlab/zumly/commit/29a933ca15984974002e5348ac1725f46891b4a8)
- chore(release): 0.2.1 [`3650886`](https://github.com/zumerlab/zumly/commit/36508866408cee1d8e1e18408e440c1c2f8370f0)
- style: 💄 cambia tamaño de vistas [`55e494c`](https://github.com/zumerlab/zumly/commit/55e494c762f180ad3a4aff213213cd51e0f95f85)

#### [v0.2.0](https://github.com/zumerlab/zumly/compare/v0.1.0...v0.2.0)

> 11 March 2020

- feat: 🎸 Add method to zoom back that is working [`92e45de`](https://github.com/zumerlab/zumly/commit/92e45de0cf48c93261785d5697408cdd54da64e6)
- feat: 🎸 add events for zoomOut method [`32c9419`](https://github.com/zumerlab/zumly/commit/32c9419a656cddf9978b49206d01ea17ffbf6e09)
- chore(release): 0.2.0 [`64bd5ef`](https://github.com/zumerlab/zumly/commit/64bd5ef2d3e98414a48eeda852d1e0bf8bf16181)

#### v0.1.0

> 11 March 2020

- Create LICENSE [`#1`](https://github.com/zumerlab/zumly/pull/1)
- First commit [`b43f619`](https://github.com/zumerlab/zumly/commit/b43f6193d1bd0bac0c5c4ea2cd7854864085c1e1)
- feat: 🎸 primer paso para registrar los estados de zoom level [`28a2223`](https://github.com/zumerlab/zumly/commit/28a222315438459c799b2bb99c5cf2d82f24f3be)
- Corrije click events para zoom [`1556460`](https://github.com/zumerlab/zumly/commit/1556460bcffa9833761d89d9351d6b11d44bed36)
- Update README.md [`8a4e55b`](https://github.com/zumerlab/zumly/commit/8a4e55bede6cfe63979ae49a09915c3c984df3b1)
- chore(release): 0.1.0 [`886a348`](https://github.com/zumerlab/zumly/commit/886a348f898729a52493ace93ef374a99d2d75b6)
- deshabilita eventos en vistas posteriores [`b7c23c7`](https://github.com/zumerlab/zumly/commit/b7c23c725b5feab6b463555c1830ed2464a1848d)
- Deshabilita interaccion de elementos de la vista actual durante zoom [`3c281ba`](https://github.com/zumerlab/zumly/commit/3c281bac68028dc8b5d019a6590651811463dc89)
- Update README.md [`e2f4ddb`](https://github.com/zumerlab/zumly/commit/e2f4ddb21c7aaa344c41b6fe0ef069e46b3dba6d)
- Update README.md [`1a57178`](https://github.com/zumerlab/zumly/commit/1a57178ea362673ee95e19c7880d03d82921b7e9)
- Create README.md [`33cb0fb`](https://github.com/zumerlab/zumly/commit/33cb0fbdd9bb48f780c8dfebb539f7a3a950332e)
