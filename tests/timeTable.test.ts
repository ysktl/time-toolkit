import { expect, test, beforeEach, afterEach } from '@rstest/core';
import '../src/components/timeTable';
import type { TimeTable } from '../src/components/timeTable';

let el: TimeTable;

beforeEach(async () => {
  el = document.createElement('time-table') as TimeTable;
  document.body.appendChild(el);
  await el.updateComplete;
});

afterEach(() => {
  el.remove();
});

const img = () => el.shadowRoot!.querySelector('img')!;

// The dial angle accumulates, so compare it modulo one full turn.
const angle = () => Number(/rotate\((-?[\d.]+)deg\)/.exec(img().style.transform)![1]);
const dialAt = () => `rotate(${angle() % 360}deg)`;

const setHour = async (hour: number) => {
  el.currentHour = hour;
  await el.updateComplete;
};

const DAY = 'rotate(0deg)';
const NOON = 'rotate(90deg)';
const EVENING = 'rotate(180deg)';
const NIGHT = 'rotate(270deg)';

// Matches the rotation rule table in README.md.
const expectedByHour = [
  NIGHT, NIGHT, NIGHT, NIGHT, NIGHT, NIGHT, NIGHT, // 0-6
  DAY, DAY, DAY, // 7-9
  NOON, NOON, NOON, NOON, NOON, NOON, // 10-15
  EVENING, EVENING, EVENING, // 16-18
  NIGHT, NIGHT, NIGHT, NIGHT, NIGHT, // 19-23
];

test('defaults to hour 0 (NIGHT)', () => {
  expect(el.currentHour).toBe(0);
  expect(img().style.transform).toBe(NIGHT);
});

test.each(expectedByHour.map((transform, hour) => ({ hour, transform })))(
  'hour $hour → $transform',
  async ({ hour, transform }) => {
    await setHour(hour);
    expect(dialAt()).toBe(transform);
  },
);

test('updates the rotation when the hour changes', async () => {
  await setHour(8);
  expect(dialAt()).toBe(DAY);
  await setHour(17);
  expect(dialAt()).toBe(EVENING);
});

test('turns clockwise by a quarter at every boundary through a full day', async () => {
  const angles: number[] = [];
  for (const hour of [6, 7, 10, 16, 19, 23, 0, 7]) {
    await setHour(hour);
    angles.push(angle());
  }
  expect(angles).toEqual([270, 360, 450, 540, 630, 630, 630, 720]);
});

test('renders the dial image with a size and alt text', () => {
  expect(img().getAttribute('alt')).toBe('time table');
  expect(img().getAttribute('width')).toBe('250');
  expect(img().getAttribute('height')).toBe('250');
  expect(img().getAttribute('src')).toBeTruthy();
});
