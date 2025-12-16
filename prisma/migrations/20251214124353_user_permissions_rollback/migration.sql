/*
  Warnings:

  - You are about to drop the column `id_role` on the `users` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_users" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "gender" TEXT,
    "phone" TEXT,
    "address" TEXT,
    "avatar" TEXT,
    "birthdate" DATETIME,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "typeAccount" TEXT NOT NULL DEFAULT 'USER',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT ''
);
INSERT INTO "new_users" ("address", "avatar", "birthdate", "created_at", "deleted_at", "deleted_by", "email", "gender", "id", "password", "phone", "status", "typeAccount", "updated_at", "username") SELECT "address", "avatar", "birthdate", "created_at", "deleted_at", "deleted_by", "email", "gender", "id", "password", "phone", "status", "typeAccount", "updated_at", "username" FROM "users";
DROP TABLE "users";
ALTER TABLE "new_users" RENAME TO "users";
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
