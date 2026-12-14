import { expect, test, beforeEach, afterEach, rs } from '@rstest/core';
import '../src/timeToolkit';
import type { TimeToolkit } from '../src/timeToolkit';
import type { HourDisplay } from '../src/components/hourDisplay';
import type { DateDisplay } from '../src/components/dateDisplay';
import type { TimeTable } from '../src/components/timeTable';

let el: TimeToolkit;

const child = <T extends Element>(selector: string) =>
  el.shadowRoot!.querySelector(selector) as T;

const hourText = async () => {
  const hourDisplay = child<HourDisplay>('hour-display');
  await hourDisplay.updateComplete;
  const root = hourDisplay.shadowRoot!;
  return `${root.querySelector('.hour-label')!.textContent} ${root.querySelector('.hour-about')!.textContent}`;
};

beforeEach(async () => {
  rs.useFakeTimers();
  rs.setSystemTime(new Date(2025, 0, 5, 9, 59));
  el = document.createElement('time-toolkit') as TimeToolkit;
  document.body.appendChild(el);
  await el.updateComplete;
});

afterEach(() => {
  el.remove();
  rs.useRealTimers();
});

test('passes the current time to every part', () => {
  expect(child<TimeTable>('time-table').currentHour).toBe(9);
  expect(child<HourDisplay>('hour-display').currentHour).toBe(9);
  expect(child<DateDisplay>('date-display').currentDate).toEqual(new Date(2025, 0, 5, 9, 59));
});

test('renders the live hour as text', async () => {
  expect(await hourText()).toBe('AM 09');
});

test('refreshes the displayed time every minute', async () => {
  rs.advanceTimersByTime(60_000);
  await el.updateComplete;

  expect(child<HourDisplay>('hour-display').currentHour).toBe(10);
  expect(await hourText()).toBe('AM 10');
});

test('does not refresh before a minute has passed', async () => {
  rs.advanceTimersByTime(59_999);
  await el.updateComplete;

  expect(child<HourDisplay>('hour-display').currentHour).toBe(9);
});

test('switches the hour exactly on the boundary even when started mid-minute', async () => {
  el.remove();
  rs.setSystemTime(new Date(2025, 0, 5, 9, 59, 45, 500));
  document.body.appendChild(el);
  await el.updateComplete;

  rs.advanceTimersByTime(14_499);
  await el.updateComplete;
  expect(child<TimeTable>('time-table').currentHour).toBe(9);

  rs.advanceTimersByTime(1);
  await el.updateComplete;
  expect(child<TimeTable>('time-table').currentHour).toBe(10);
  expect(rs.getTimerCount()).toBe(1);
});

test('a fixed date overrides the live clock', async () => {
  el.date = new Date(2024, 11, 31, 20, 0);
  await el.updateComplete;

  expect(child<TimeTable>('time-table').currentHour).toBe(20);
  expect(child<DateDisplay>('date-display').currentDate).toEqual(new Date(2024, 11, 31, 20, 0));
  expect(await hourText()).toBe('PM 08');

  rs.advanceTimersByTime(60 * 60_000);
  await el.updateComplete;
  expect(child<TimeTable>('time-table').currentHour).toBe(20);
});

test('clearing the fixed date returns to the live clock', async () => {
  el.date = new Date(2024, 11, 31, 20, 0);
  await el.updateComplete;
  el.date = undefined;
  await el.updateComplete;

  expect(child<TimeTable>('time-table').currentHour).toBe(9);
});

test('stops the timer when removed from the page', () => {
  expect(rs.getTimerCount()).toBe(1);
  el.remove();
  expect(rs.getTimerCount()).toBe(0);
});

test('restarts the clock with the current time when re-attached', async () => {
  el.remove();
  rs.setSystemTime(new Date(2025, 0, 5, 18, 30));
  document.body.appendChild(el);
  await el.updateComplete;

  expect(child<TimeTable>('time-table').currentHour).toBe(18);
  expect(rs.getTimerCount()).toBe(1);
});
