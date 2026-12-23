# TimeToolkit

## What's this?

This is a time web component that can be used across microservices.

Since it is built with **lit**, it can be used with any framework.

### Preview

- [Demo](https://ysktl.github.io/time-toolkit/): the widget showing the current time, with buttons to jump to the next boundary or hour and watch the dial turn
- [Storybook](https://ysktl.github.io/time-toolkit/storybook/): every component and state

Both are deployed to GitHub Pages from `main`. Run `pnpm run storybook` to try them locally.
The screenshots below come from the Storybook stories; regenerate them with `pnpm run screenshots`.

![Day](./docs/screenshots/day.png)

![Noon](./docs/screenshots/noon.png)

![Evening](./docs/screenshots/evening.png)

![Night](./docs/screenshots/night.png)

### Timetable rotation rule

| AM/PM | START_HOUR | CATEGORY |
| --- | --- | --- |
| AM | 07 | DAY |
| AM | 10 | NOON |
| PM | 04 | EVENING |
| PM | 07 | NIGHT |

## Usage

```sh
npm install @ysktl/time-toolkit
```

Import the package once, then place the element anywhere in your HTML.
The component reads the current time itself and refreshes at the start of every minute.
When the hour crosses a boundary in the table above, the dial turns clockwise by a quarter.

```ts
import "@ysktl/time-toolkit";
```

```html
<time-toolkit></time-toolkit>
```

The parts can also be used on their own:

| Element | Property | Type |
| --- | --- | --- |
| `<time-table>` | `currentHour` | `number` (0-23) |
| `<hour-display>` | `currentHour` | `number` (0-23) |
| `<date-display>` | `currentDate` | `Date` |

## Development

```sh
pnpm install
pnpm run dev        # dev server
pnpm run storybook  # component catalog
pnpm run lint
pnpm run typecheck
pnpm run test
pnpm run build      # demo page
pnpm run build:lib  # npm package into lib/
pnpm run build:pages  # demo + Storybook, as deployed to GitHub Pages
```

To smoke-test the distributable package, run `pnpm exec playwright install chromium` once,
then `pnpm run test:package`. It packs and installs the tarball in a temporary
consumer, checks TypeScript declarations, and renders the clock in Chromium. It does not publish.
CI and the release workflow both use `bash scripts/prepare-release-package.sh`
(on Linux), which packs once, tests that archive, and checks its SHA-256 after
the test. The release workflow publishes that exact archive only after the gate passes.

CI pins every GitHub Action in `.github/workflows/actions.lock`.
After you change a workflow, run `gh actions-lock` (install it with
`gh extension install github/gh-actions-lock`) and commit the updated lockfile.

## Dependency libraries

- pnpm
- Rsbuild
- Rslint
- Rstest
- lit
- storybook
