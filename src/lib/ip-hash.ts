import { startOfDay } from 'date-fns';
import { hash, secret } from '@/lib/crypto';

/** Stored length, in hex characters (128 bits of a SHA-512 digest). */
export const IP_HASH_LENGTH = 32;

/**
 * Custom to this fork. The visitor IP is never stored; this keyed hash of it is.
 *
 * The key is derived from APP_SECRET and the calendar day (server time, UTC on
 * Vercel), so the same IP gives a different value every day and the value cannot
 * be recomputed without the server secret. It is still pseudonymous personal
 * data: it is cleared again by the retention job (/api/cron/ip-retention).
 */
export function hashIp(ip: string | null | undefined, createdAt: Date = new Date()): string | null {
  if (!ip) {
    return null;
  }

  const dailySalt = hash(secret(), 'visitor-ip', startOfDay(createdAt).toUTCString());

  return hash(dailySalt, ip).slice(0, IP_HASH_LENGTH);
}
