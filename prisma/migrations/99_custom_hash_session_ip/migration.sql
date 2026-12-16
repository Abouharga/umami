-- Custom to this fork, not part of upstream Umami.
-- Stop storing the plain visitor IP. Dropping the column deletes every IP
-- stored so far. From now on only a keyed, daily-salted hash is stored.
-- AlterTable
ALTER TABLE "session" DROP COLUMN "ip";

-- AlterTable
ALTER TABLE "session" ADD COLUMN     "ip_hash" VARCHAR(32);
