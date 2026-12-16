-- Custom to this fork, not part of upstream Umami.
-- Stores the visitor IP address the session was first seen from.
-- AlterTable
ALTER TABLE "session" ADD COLUMN     "ip" VARCHAR(45);
