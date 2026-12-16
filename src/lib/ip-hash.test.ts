import { describe, expect, test } from 'vitest';

process.env.APP_SECRET ??= 'test-app-secret';

import { hashIp, IP_HASH_LENGTH } from './ip-hash';

describe('hashIp', () => {
  const day1 = new Date('2026-12-16T10:00:00Z');
  const day1Later = new Date('2026-12-16T11:30:00Z');
  const day2 = new Date('2026-12-18T10:00:00Z');

  test('returns a fixed-length hex value that does not contain the IP', () => {
    const value = hashIp('203.0.113.7', day1);

    expect(value).toMatch(new RegExp(`^[0-9a-f]{${IP_HASH_LENGTH}}$`));
    expect(value).not.toContain('203');
  });

  test('is stable within a day and rotates on another day', () => {
    expect(hashIp('203.0.113.7', day1)).toBe(hashIp('203.0.113.7', day1Later));
    expect(hashIp('203.0.113.7', day1)).not.toBe(hashIp('203.0.113.7', day2));
  });

  test('differs per IP and passes empty values through as null', () => {
    expect(hashIp('203.0.113.7', day1)).not.toBe(hashIp('203.0.113.8', day1));
    expect(hashIp('', day1)).toBeNull();
    expect(hashIp(undefined, day1)).toBeNull();
  });
});
