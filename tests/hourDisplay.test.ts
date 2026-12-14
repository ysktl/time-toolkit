import { expect, test, beforeEach, afterEach } from '@rstest/core';
import '../src/components/hourDisplay';
import type { HourDisplay } from '../src/components/hourDisplay';

let el: HourDisplay;

beforeEach(async () => {
  el = document.createElement('hour-display') as HourDisplay;
  document.body.appendChild(el);
  await el.updateComplete;
});

afterEach(() => {
  document.body.removeChild(el);
});

test('hour 9 → "09"', async () => {
  el.currentHour = 9;
  await el.updateComplete;
  expect(el.shadowRoot!.querySelector('.hour-about')!.textContent).toBe('09');
});

test('hour 13 → "01" (12h mod)', async () => {
  el.currentHour = 13;
  await el.updateComplete;
  expect(el.shadowRoot!.querySelector('.hour-about')!.textContent).toBe('01');
});

test('hour 0 → "00"', async () => {
  el.currentHour = 0;
  await el.updateComplete;
  expect(el.shadowRoot!.querySelector('.hour-about')!.textContent).toBe('00');
});

test('hour 11 → AM label', async () => {
  el.currentHour = 11;
  await el.updateComplete;
  expect(el.shadowRoot!.querySelector('.hour-label')!.textContent).toBe('AM');
});

test('hour 12 → PM label', async () => {
  el.currentHour = 12;
  await el.updateComplete;
  expect(el.shadowRoot!.querySelector('.hour-label')!.textContent).toBe('PM');
});
