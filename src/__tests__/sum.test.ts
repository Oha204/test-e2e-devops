import { expect, test } from 'vitest'
import { multiply, sumLargeNumbers, sumSmallNumbers } from '../modules/sum'

test('adds 1 + 2 to equal 3', () => {
  expect(sumSmallNumbers(1, 2)).toBe(3)
})

test('adds 42 and 30 to equal 72', () => {
  expect(sumLargeNumbers(42, 30)).toBe(72);
});

test('multiplies 3 and 4 to equal 12', () => {
  expect(multiply(3, 4)).toBe(12);
});

test('multiplies 5 and 7 to equal 35', () => {
  expect(multiply(5, 7)).toBe(35);
});