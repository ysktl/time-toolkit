import { expect, test, beforeEach, afterEach, rs } from '@rstest/core';
import '../src/timeToolkit';
import { nextBoundary, setUpDemoControls } from '../src/demo';
import type { TimeToolkit } from '../src/timeToolkit';

let toolkit: TimeToolkit;

const click = (action: string) =>
  document.querySelector<HTMLButtonElement>(`[data-action="${action}"]`)!.click();
const status = () => document.querySelector('.demo-status')!.textContent;

beforeEach(() => {
  rs.useFakeTimers();
  rs.setSystemTime(new Date(2025, 0, 5, 9, 59));
  document.body.innerHTML = `
    <time-toolkit></time-toolkit>
    <div class="demo-controls">
      <button data-action="next-boundary"></button>
      <button data-action="next-hour"></button>
      <button data-action="live"></button>
      <output class="demo-status">Live</output>
    </div>
  `;
  toolkit = document.querySelector('time-toolkit')!;
  setUpDemoControls();
});

afterEach(() => {
  document.body.innerHTML = '';
  rs.useRealTimers();
});

test.each([
  { from: new Date(2025, 0, 5, 9, 59), to: new Date(2025, 0, 5, 10) },
  { from: new Date(2025, 0, 5, 10), to: new Date(2025, 0, 5, 16) },
  { from: new Date(2025, 0, 5, 16, 30), to: new Date(2025, 0, 5, 19) },
  { from: new Date(2025, 0, 5, 19), to: new Date(2025, 0, 6, 7) },
  { from: new Date(2025, 0, 6, 2), to: new Date(2025, 0, 6, 7) },
])('next boundary after $from is $to', ({ from, to }) => {
  expect(nextBoundary(from)).toEqual(to);
});

test('Next boundary jumps from the live time to the next dial turn', () => {
  click('next-boundary');
  expect(toolkit.date).toEqual(new Date(2025, 0, 5, 10));
  click('next-boundary');
  expect(toolkit.date).toEqual(new Date(2025, 0, 5, 16));
  expect(status()).toContain('16:00');
});

test('+1 hour advances to the next full hour', () => {
  click('next-hour');
  expect(toolkit.date).toEqual(new Date(2025, 0, 5, 10));
  click('next-hour');
  expect(toolkit.date).toEqual(new Date(2025, 0, 5, 11));
});

test('Live returns to the live clock', () => {
  click('next-boundary');
  click('live');
  expect(toolkit.date).toBeUndefined();
  expect(status()).toBe('Live');
});
