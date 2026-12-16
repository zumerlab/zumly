# Working on Zumly

Read [the Zumly skill](skills/zumly/SKILL.md) for examples and [the driver reference](skills/zumly/references/custom-driver.md) for transition contracts. Edit those files directly. Claude Code and Codex discover the same folder through project links.

For repository examples, see the [application guide](.claude/skills/zumly-guide/SKILL.md) and [new driver checklist](.claude/skills/new-driver/SKILL.md).

## Navigation

- Check `package.json` for the current version. In Zumly 1.3 give the canvas a positioned, sized parent, register named views with a single `.z-view` root and prefer native `button.zoom-me[data-to]` triggers. Mount once and destroy the instance at teardown.
- Zumly owns navigation between views. Orbit handles radial layout and the camera within a scene. Protect local gestures with `data-z-interactive`. Keep nested canvases independent.
- Preserve keyboard navigation, reduced motion, focus return and browser Back. Check rapid transitions and disposal. Treat a trigger’s data as part of its destination.

## Verification

- Follow [CONTRIBUTING.md](CONTRIBUTING.md). Run `npm ci`, then `npm run test:pack` for exports. Run `BROWSER=chromium npm test -- --maxWorkers=2 --minWorkers=1` and repeat with `firefox` when installed.
- Run `BROWSER=webkit npm test -- --maxWorkers=1 --minWorkers=1` for WebKit. Its shared history write limit can interrupt router tests running in parallel.
- Run `node scripts/build-docs.mjs` after changing the docs or skill, then `node scripts/build-docs.mjs --check` and `npm run test:skill`. Keep the skill, reference, download and `docs/llms*.txt` aligned with the actual API.
