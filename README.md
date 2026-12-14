# TimeToolkit

## What's this?

This is a time web component that can be used across microservices.

Since it is built with **lit**, it can be used with any framework.

### Preview

- [Demo Site](https://github.com/ysktl/time-toolkit/index.html)

![Day](./docs/screenshots/day.jpg)

![Noon](./docs/screenshots/noon.jpg)

![Evening](./docs/screenshots/evening.jpg)

![Night](./docs/screenshots/night.jpg)

### Timetable rotation rule

| AM/PM | START_HOUR | CATEGORY |
| --- | --- | --- |
| AM | 07 | DAY |
| AM | 10 | NOON |
| PM | 04 | EVENING |
| PM | 07 | NIGHT |

## Usage

Import the entry module once, then place the element anywhere in your HTML.
The component reads the current time itself and refreshes every minute.

```ts
import "time-toolkit/src/timeToolkit";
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
pnpm run build
```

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
