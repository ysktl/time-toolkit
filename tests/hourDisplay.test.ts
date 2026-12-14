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
  el.remove();
});

const render = async (hour: number) => {
  el.currentHour = hour;
  await el.updateComplete;
  const root = el.shadowRoot!;
  return {
    label: root.querySelector('.hour-label')!.textContent,
    hour: root.querySelector('.hour-about')!.textContent,
  };
};

test.each([
  { input: 0, label: 'AM', hour: '00' },
  { input: 1, label: 'AM', hour: '01' },
  { input: 9, label: 'AM', hour: '09' },
  { input: 11, label: 'AM', hour: '11' },
  { input: 12, label: 'PM', hour: '00' },
  { input: 13, label: 'PM', hour: '01' },
  { input: 16, label: 'PM', hour: '04' },
  { input: 19, label: 'PM', hour: '07' },
  { input: 23, label: 'PM', hour: '11' },
])('hour $input → $label $hour', async ({ input, label, hour }) => {
  expect(await render(input)).toEqual({ label, hour });
});

test('defaults to AM 00', () => {
  const root = el.shadowRoot!;
  expect(root.querySelector('.hour-label')!.textContent).toBe('AM');
  expect(root.querySelector('.hour-about')!.textContent).toBe('00');
});

test('reflects the currentHour attribute', async () => {
  el.setAttribute('currenthour', '15');
  await el.updateComplete;
  expect(el.currentHour).toBe(15);
});
