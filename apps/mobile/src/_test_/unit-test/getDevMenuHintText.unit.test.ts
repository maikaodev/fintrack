import { describe, expect, test } from '@jest/globals';
import { getDevMenuHintText } from '../../utils/getDevMenuHintText';

describe('getDevMenuHintText', () => {
  test('returns browser hint for web', () => {
    expect(getDevMenuHintText('web', false)).toBe('use browser devtools');
  });

  test('returns device hint when running on device', () => {
    expect(getDevMenuHintText('ios', true)).toBe(
      'shake device or press m in terminal',
    );
  });

  test('returns expected shortcut for android emulator', () => {
    expect(getDevMenuHintText('android', false)).toBe(
      'press cmd+m (or ctrl+m)',
    );
  });
});
