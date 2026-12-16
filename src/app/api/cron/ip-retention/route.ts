import prisma from '@/lib/prisma';
import { json, unauthorized } from '@/lib/response';

const DEFAULT_RETENTION_DAYS = 7;

/**
 * Custom to this fork. Daily retention job for the visitor IP hash: clears
 * session.ip_hash on every session older than IP_HASH_RETENTION_DAYS (default 7).
 * The session itself and its statistics stay.
 *
 * Called by the Vercel cron in vercel.json, which sends CRON_SECRET as a bearer
 * token. Without CRON_SECRET the route refuses every request.
 */
export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || request.headers.get('authorization') !== `Bearer ${cronSecret}`) {
    return unauthorized();
  }

  const days = Math.max(1, Number(process.env.IP_HASH_RETENTION_DAYS) || DEFAULT_RETENTION_DAYS);
  const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const { count } = await prisma.client.session.updateMany({
    where: { ipHash: { not: null }, createdAt: { lt: cutoff } },
    data: { ipHash: null },
  });

  return json({ ok: true, retentionDays: days, cleared: count });
}
