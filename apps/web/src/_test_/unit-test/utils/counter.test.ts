import { describe, expect, test } from 'vitest';
import { increment } from '../../../utils/counter';

describe('counter helper', () => {
  test('increments a number by one', () => {
    expect(increment(1)).toBe(2);
  });
});
