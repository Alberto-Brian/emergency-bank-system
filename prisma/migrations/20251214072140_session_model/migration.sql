/*
  Warnings:

  - You are about to drop the `_EmployeeToPermission` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_PermissionToUser` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `assignments` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `companies` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `employees` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `id_company` on the `audit_logs` table. All the data in the column will be lost.
  - You are about to drop the column `id_company` on the `departments` table. All the data in the column will be lost.
  - You are about to drop the column `id_company` on the `roles` table. All the data in the column will be lost.
  - You are about to drop the column `id_company` on the `settings` table. All the data in the column will be lost.
  - Added the required column `id_role` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "_EmployeeToPermission_B_index";

-- DropIndex
DROP INDEX "_EmployeeToPermission_AB_unique";

-- DropIndex
DROP INDEX "_PermissionToUser_B_index";

-- DropIndex
DROP INDEX "_PermissionToUser_AB_unique";

-- DropIndex
DROP INDEX "assignments_id_employee_id_pharmacy_id_role_key";

-- DropIndex
DROP INDEX "companies_identity_key";

-- DropIndex
DROP INDEX "employees_employee_code_key";

-- DropIndex
DROP INDEX "employees_bi_key";

-- DropIndex
DROP INDEX "employees_id_user_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "_EmployeeToPermission";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "_PermissionToUser";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "assignments";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "companies";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "employees";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "sessions" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_user" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires_at" DATETIME NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "sessions_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_ExtraPermissions" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_ExtraPermissions_A_fkey" FOREIGN KEY ("A") REFERENCES "permissions" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_ExtraPermissions_B_fkey" FOREIGN KEY ("B") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_audit_logs" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "event_type" TEXT NOT NULL,
    "event_category" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "id_user" TEXT,
    "user_email" TEXT,
    "ip_address" TEXT,
    "user_agent" TEXT,
    "table_name" TEXT,
    "record_id" TEXT,
    "old_values" TEXT,
    "new_values" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "audit_logs_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "users" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_audit_logs" ("created_at", "description", "event_category", "event_type", "id", "id_user", "ip_address", "new_values", "old_values", "record_id", "table_name", "user_agent", "user_email") SELECT "created_at", "description", "event_category", "event_type", "id", "id_user", "ip_address", "new_values", "old_values", "record_id", "table_name", "user_agent", "user_email" FROM "audit_logs";
DROP TABLE "audit_logs";
ALTER TABLE "new_audit_logs" RENAME TO "audit_logs";
CREATE INDEX "audit_logs_event_type_idx" ON "audit_logs"("event_type");
CREATE INDEX "audit_logs_created_at_idx" ON "audit_logs"("created_at");
CREATE INDEX "audit_logs_id_user_idx" ON "audit_logs"("id_user");
CREATE INDEX "audit_logs_table_name_idx" ON "audit_logs"("table_name");
CREATE TABLE "new_departments" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "code" TEXT NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT ''
);
INSERT INTO "new_departments" ("code", "created_at", "deleted_at", "deleted_by", "description", "id", "name", "status", "updated_at") SELECT "code", "created_at", "deleted_at", "deleted_by", "description", "id", "name", "status", "updated_at" FROM "departments";
DROP TABLE "departments";
ALTER TABLE "new_departments" RENAME TO "departments";
CREATE TABLE "new_roles" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "icon" TEXT,
    "description" TEXT,
    "level" INTEGER NOT NULL DEFAULT 1,
    "id_department" TEXT,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    CONSTRAINT "roles_id_department_fkey" FOREIGN KEY ("id_department") REFERENCES "departments" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_roles" ("created_at", "deleted_at", "deleted_by", "description", "icon", "id", "id_department", "level", "name", "status", "updated_at") SELECT "created_at", "deleted_at", "deleted_by", "description", "icon", "id", "id_department", "level", "name", "status", "updated_at" FROM "roles";
DROP TABLE "roles";
ALTER TABLE "new_roles" RENAME TO "roles";
CREATE TABLE "new_settings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_user" TEXT,
    "default_currency" TEXT NOT NULL DEFAULT 'AOA',
    "session_timeout" INTEGER NOT NULL DEFAULT 60,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "created_by" TEXT NOT NULL,
    "updated_by" TEXT,
    CONSTRAINT "settings_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "users" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_settings" ("created_at", "created_by", "default_currency", "id", "id_user", "session_timeout", "status", "updated_at", "updated_by") SELECT "created_at", "created_by", "default_currency", "id", "id_user", "session_timeout", "status", "updated_at", "updated_by" FROM "settings";
DROP TABLE "settings";
ALTER TABLE "new_settings" RENAME TO "settings";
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
    "id_role" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    CONSTRAINT "users_id_role_fkey" FOREIGN KEY ("id_role") REFERENCES "roles" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_users" ("address", "avatar", "birthdate", "created_at", "deleted_at", "deleted_by", "email", "gender", "id", "password", "phone", "status", "typeAccount", "updated_at", "username") SELECT "address", "avatar", "birthdate", "created_at", "deleted_at", "deleted_by", "email", "gender", "id", "password", "phone", "status", "typeAccount", "updated_at", "username" FROM "users";
DROP TABLE "users";
ALTER TABLE "new_users" RENAME TO "users";
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "sessions_token_key" ON "sessions"("token");

-- CreateIndex
CREATE UNIQUE INDEX "_ExtraPermissions_AB_unique" ON "_ExtraPermissions"("A", "B");

-- CreateIndex
CREATE INDEX "_ExtraPermissions_B_index" ON "_ExtraPermissions"("B");
