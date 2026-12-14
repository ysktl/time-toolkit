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
  document.body.removeChild(el);
});

const getRotateDeg = () => {
  const img = el.shadowRoot!.querySelector('img')!;
  return img.style.transform;
};

const setHour = async (hour: number) => {
  el.currentHour = hour;
  await el.updateComplete;
};

test('hour 8 → DAY (0deg)', async () => {
  await setHour(8);
  expect(getRotateDeg()).toBe('rotate(0deg)');
});

test('hour 10 → NOON (90deg)', async () => {
  await setHour(10);
  expect(getRotateDeg()).toBe('rotate(90deg)');
});

test('hour 16 → EVENING (180deg)', async () => {
  await setHour(16);
  expect(getRotateDeg()).toBe('rotate(180deg)');
});

test('hour 19 → NIGHT (270deg)', async () => {
  await setHour(19);
  expect(getRotateDeg()).toBe('rotate(270deg)');
});

test('hour 0 → NIGHT (270deg)', async () => {
  await setHour(0);
  expect(getRotateDeg()).toBe('rotate(270deg)');
});

test('hour 6 → NIGHT (270deg), just before DAY starts', async () => {
  await setHour(6);
  expect(getRotateDeg()).toBe('rotate(270deg)');
});

test('hour 7 → DAY (0deg)', async () => {
  await setHour(7);
  expect(getRotateDeg()).toBe('rotate(0deg)');
});
