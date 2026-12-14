import { rotateModeAt } from "./components/timeTable";
import type { TimeToolkit } from "./timeToolkit";

const HOUR_MS = 60 * 60_000;

const startOfHour = (date: Date) => {
  const result = new Date(date);
  result.setMinutes(0, 0, 0);
  return result;
};

const addHour = (date: Date) => new Date(startOfHour(date).getTime() + HOUR_MS);

/** The first full hour after `date` at which the dial turns. */
export const nextBoundary = (date: Date) => {
  const mode = rotateModeAt(date.getHours());
  let next = addHour(date);
  while (rotateModeAt(next.getHours()) === mode) next = addHour(next);
  return next;
};

const formatStatus = (date?: Date) =>
  date
    ? `Fixed ${date.toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false })}`
    : "Live";

/** Wires the demo page's buttons to a `<time-toolkit>`, so the boundary rotation can be tried without waiting. */
export const setUpDemoControls = (root: ParentNode = document) => {
  const toolkit = root.querySelector<TimeToolkit>("time-toolkit");
  const controls = root.querySelector<HTMLElement>(".demo-controls");
  const status = root.querySelector<HTMLOutputElement>(".demo-status");
  if (!toolkit || !controls || !status) return;

  const actions: Record<string, (current: Date) => Date | undefined> = {
    "next-boundary": nextBoundary,
    "next-hour": addHour,
    live: () => undefined,
  };

  controls.addEventListener("click", (event) => {
    const action = (event.target as Element).closest("button")?.dataset.action;
    if (!action || !(action in actions)) return;
    toolkit.date = actions[action](toolkit.date ?? new Date());
    status.value = formatStatus(toolkit.date);
  });
};
