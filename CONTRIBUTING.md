# How to contribute

Zumly is a community-driven project and your contribution matters.

If you haven't already, come find us in [our Telegram group](https://t.me/ZumlyCommunity). We want you working on things you're excited about.

## Testing

Tests live in [`__tests__/`](https://github.com/zumerlab/zumly/tree/main/__tests__) and run with [Vitest](https://vitest.dev/) + Playwright (`npm run test`). Please add or update tests when you change behavior.

## Transition drivers

Custom `transitions.driver` implementations are documented in **[docs/DRIVER_API.md](docs/DRIVER_API.md)**. Prefer shared helpers from `zumly/driver-helpers` (or `src/drivers/driver-helpers.js` in this repo).

## Release

Zumly compiles its browser, ESM, CommonJS and CSS bundles into `dist/`. Run `npm run compile` to build those files alone. The `prepack` hook runs that compilation automatically for both `npm pack` and `npm publish`.

Start on a clean `main` with the latest tags and run the tests.

1. `npm run bump:dry` previews the version change.
2. `npm run bump` runs the interactive version prompt. `npm version` creates the local version commit and tag, then `postversion` updates `CHANGELOG.md`. Review the entry before continuing.
3. `npm run release` commits only `CHANGELOG.md` and pushes the branch and annotated tags to GitHub.
4. `npm publish --access public` publishes the package to npm as a separate step.

To inspect the package before publishing, use `npm pack --dry-run`. To save a tarball locally, use `npm run build`. Both run `prepack`.

## Submitting changes

Please send a [GitHub Pull Request to Zumly](https://github.com/zumerlab/zumly/pulls) with a clear list of what you've done (read more about [pull requests](http://help.github.com/pull-requests/)). 
When you send a pull request, we will love you forever if you include spec test. Please follow our coding conventions (below) and make sure all of your commits are atomic (one feature per commit).

## Coding conventions

Start reading our code and you'll get the hang of it. Besides, an [.editorconfig](https://github.com/zumerlab/zumly/blob/main/.editorconfig) is provided.

Thanks,

Juan Martín Muda
