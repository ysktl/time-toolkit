import { expect, test, beforeEach, afterEach } from '@rstest/core';
import '../src/components/dateDisplay';
import type { DateDisplay } from '../src/components/dateDisplay';

let el: DateDisplay;

beforeEach(async () => {
  el = document.createElement('date-display') as DateDisplay;
  document.body.appendChild(el);
  await el.updateComplete;
});

afterEach(() => {
  document.body.removeChild(el);
});

test('formats date as yyyy-mm-dd', async () => {
  el.currentDate = new Date(2025, 0, 5); // 2025-01-05
  await el.updateComplete;
  expect(el.shadowRoot!.querySelector('.date-about')!.textContent).toBe('2025-01-05');
});

test('pads month and day with zero', async () => {
  el.currentDate = new Date(2024, 8, 3); // 2024-09-03
  await el.updateComplete;
  expect(el.shadowRoot!.querySelector('.date-about')!.textContent).toBe('2024-09-03');
});

test('shows DATE label', async () => {
  expect(el.shadowRoot!.querySelector('.date-label')!.textContent).toBe('DATE');
});
