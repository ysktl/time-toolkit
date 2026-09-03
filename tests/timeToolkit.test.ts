import { expect, test, beforeEach, afterEach } from '@rstest/core';
import '../src/timeToolkit';
import type { TimeToolkit } from '../src/timeToolkit';
import type { HourDisplay } from '../src/components/hourDisplay';
import type { DateDisplay } from '../src/components/dateDisplay';

let el: TimeToolkit;

beforeEach(async () => {
  el = document.createElement('time-toolkit') as TimeToolkit;
  document.body.appendChild(el);
  await el.updateComplete;
});

afterEach(() => {
  document.body.removeChild(el);
});

test('renders hour-display with currentHour', async () => {
  const hourDisplay = el.shadowRoot!.querySelector('hour-display') as HourDisplay;
  expect(hourDisplay).not.toBeNull();
  expect(typeof hourDisplay.currentHour).toBe('number');
});

test('renders date-display with currentDate', async () => {
  const dateDisplay = el.shadowRoot!.querySelector('date-display') as DateDisplay;
  expect(dateDisplay).not.toBeNull();
  expect(dateDisplay.currentDate).toBeInstanceOf(Date);
});

test('renders time-table', async () => {
  expect(el.shadowRoot!.querySelector('time-table')).not.toBeNull();
});
