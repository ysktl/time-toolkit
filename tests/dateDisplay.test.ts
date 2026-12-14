import { expect, test, beforeEach, afterEach, rs } from '@rstest/core';
import '../src/components/dateDisplay';
import type { DateDisplay } from '../src/components/dateDisplay';

let el: DateDisplay;

beforeEach(async () => {
  el = document.createElement('date-display') as DateDisplay;
  document.body.appendChild(el);
  await el.updateComplete;
});

afterEach(() => {
  el.remove();
  rs.useRealTimers();
});

const renderDate = async (date: Date) => {
  el.currentDate = date;
  await el.updateComplete;
  return el.shadowRoot!.querySelector('.date-about')!.textContent;
};

test.each([
  { date: new Date(2025, 0, 5), expected: '2025-01-05' },
  { date: new Date(2024, 8, 3), expected: '2024-09-03' },
  { date: new Date(2024, 11, 31, 23, 59), expected: '2024-12-31' },
  { date: new Date(2024, 1, 29), expected: '2024-02-29' },
  { date: new Date(2025, 9, 10, 0, 0), expected: '2025-10-10' },
])('formats $expected', async ({ date, expected }) => {
  expect(await renderDate(date)).toBe(expected);
});

test('uses local time, not UTC', async () => {
  // 00:30 local time is still the same calendar day locally in every timezone.
  expect(await renderDate(new Date(2025, 5, 1, 0, 30))).toBe('2025-06-01');
});

test('defaults to today', async () => {
  rs.useFakeTimers();
  rs.setSystemTime(new Date(2026, 2, 14, 12, 0));
  const fresh = document.createElement('date-display') as DateDisplay;
  document.body.appendChild(fresh);
  await fresh.updateComplete;

  expect(fresh.shadowRoot!.querySelector('.date-about')!.textContent).toBe('2026-03-14');
  fresh.remove();
});

test('shows DATE label', () => {
  expect(el.shadowRoot!.querySelector('.date-label')!.textContent).toBe('DATE');
});
