-- CreateTable
CREATE TABLE "Address" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_user" TEXT,
    "id_client" TEXT,
    "city" TEXT,
    "complement" TEXT,
    "country" TEXT NOT NULL,
    "neighborhood" TEXT,
    "street_number" TEXT,
    "region_level_1" TEXT NOT NULL,
    "region_level_2" TEXT NOT NULL,
    "street" TEXT,
    "zip_code" TEXT,
    "id_location" TEXT,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    CONSTRAINT "Address_id_location_fkey" FOREIGN KEY ("id_location") REFERENCES "Location" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Address_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "users" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "companies" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "identity" TEXT,
    "phone" TEXT,
    "site" TEXT,
    "email" TEXT,
    "address" TEXT,
    "logo" TEXT,
    "street" TEXT,
    "city" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    "deleted_at" DATETIME,
    "status" BOOLEAN NOT NULL DEFAULT true
);

-- CreateTable
CREATE TABLE "Location" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "latitude" REAL NOT NULL,
    "longitude" REAL NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT ''
);

-- CreateTable
CREATE TABLE "users" (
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

-- CreateTable
CREATE TABLE "clients" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "id_user" TEXT NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    CONSTRAINT "clients_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "employees" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "marital_status" TEXT,
    "education_level" TEXT,
    "dependent_count" INTEGER DEFAULT 0,
    "id_user" TEXT NOT NULL,
    "id_company" TEXT NOT NULL,
    "bi" TEXT,
    "emergency_contact" TEXT,
    "base_salary" DECIMAL,
    "allowances" DECIMAL,
    "total_salary" DECIMAL,
    "currency" TEXT DEFAULT 'AOA',
    "join_date" DATETIME,
    "contract_type" TEXT,
    "work_schedule" TEXT,
    "id_supervisor" TEXT,
    "employee_code" TEXT,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    CONSTRAINT "employees_id_company_fkey" FOREIGN KEY ("id_company") REFERENCES "companies" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "employees_id_supervisor_fkey" FOREIGN KEY ("id_supervisor") REFERENCES "employees" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "employees_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "assignments" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_employee" TEXT NOT NULL,
    "id_pharmacy" TEXT NOT NULL,
    "id_department" TEXT,
    "id_role" TEXT NOT NULL,
    "start_date" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "end_date" DATETIME,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    CONSTRAINT "assignments_id_employee_fkey" FOREIGN KEY ("id_employee") REFERENCES "employees" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "assignments_id_role_fkey" FOREIGN KEY ("id_role") REFERENCES "roles" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "assignments_id_department_fkey" FOREIGN KEY ("id_department") REFERENCES "departments" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "departments" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "code" TEXT NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "id_company" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    CONSTRAINT "departments_id_company_fkey" FOREIGN KEY ("id_company") REFERENCES "companies" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "roles" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "icon" TEXT,
    "description" TEXT,
    "level" INTEGER NOT NULL DEFAULT 1,
    "id_department" TEXT,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "id_company" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    CONSTRAINT "roles_id_company_fkey" FOREIGN KEY ("id_company") REFERENCES "companies" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "roles_id_department_fkey" FOREIGN KEY ("id_department") REFERENCES "departments" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "permissions" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "code" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT ''
);

-- CreateTable
CREATE TABLE "products" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "brand" TEXT,
    "sku" TEXT NOT NULL,
    "description" TEXT,
    "form" TEXT NOT NULL DEFAULT 'Comprimido',
    "requires_prescription" BOOLEAN NOT NULL DEFAULT false,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "image" TEXT NOT NULL,
    "id_category" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    "warnings" TEXT,
    CONSTRAINT "products_id_category_fkey" FOREIGN KEY ("id_category") REFERENCES "categories" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "stock_items" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_product" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "location" TEXT NOT NULL,
    "expires_at" DATETIME NOT NULL,
    "image" TEXT,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    "generic_name" TEXT,
    "health_registration_number" TEXT,
    "active_ingredient" TEXT,
    "dose" TEXT,
    "origin" TEXT,
    CONSTRAINT "stock_items_id_product_fkey" FOREIGN KEY ("id_product") REFERENCES "products" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "stock_item_statuses" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_stock_item" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "reason" TEXT,
    "reference_id" TEXT,
    "notes" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    CONSTRAINT "stock_item_statuses_id_stock_item_fkey" FOREIGN KEY ("id_stock_item") REFERENCES "stock_items" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "stock_status_history" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_stock_item" TEXT NOT NULL,
    "from_status" TEXT NOT NULL,
    "to_status" TEXT NOT NULL,
    "quantity_affected" INTEGER NOT NULL,
    "reason" TEXT,
    "reference_id" TEXT,
    "notes" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    CONSTRAINT "stock_status_history_id_stock_item_fkey" FOREIGN KEY ("id_stock_item") REFERENCES "stock_items" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "more_images" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_product" TEXT NOT NULL,
    "id_pharmagest" TEXT,
    "url_image" TEXT,
    "image" TEXT,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    CONSTRAINT "more_images_id_product_fkey" FOREIGN KEY ("id_product") REFERENCES "products" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "nationalities" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "status" BOOLEAN NOT NULL DEFAULT true
);

-- CreateTable
CREATE TABLE "social_medias" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT ''
);

-- CreateTable
CREATE TABLE "categories" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    "description" TEXT,
    "image" TEXT,
    "id_company" TEXT,
    "id_parent" TEXT,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    "deleted_by" TEXT NOT NULL DEFAULT '',
    CONSTRAINT "categories_id_parent_fkey" FOREIGN KEY ("id_parent") REFERENCES "categories" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "settings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_company" TEXT,
    "id_user" TEXT,
    "default_currency" TEXT NOT NULL DEFAULT 'AOA',
    "session_timeout" INTEGER NOT NULL DEFAULT 60,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "created_by" TEXT NOT NULL,
    "updated_by" TEXT,
    CONSTRAINT "settings_id_company_fkey" FOREIGN KEY ("id_company") REFERENCES "companies" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "settings_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "users" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "password_policies" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_settings" TEXT NOT NULL,
    "min_length" INTEGER NOT NULL DEFAULT 8,
    "require_uppercase" BOOLEAN NOT NULL DEFAULT true,
    "require_lowercase" BOOLEAN NOT NULL DEFAULT true,
    "require_numbers" BOOLEAN NOT NULL DEFAULT true,
    "require_special_chars" BOOLEAN NOT NULL DEFAULT true,
    "password_expiry_days" INTEGER DEFAULT 90,
    "password_history" INTEGER NOT NULL DEFAULT 5,
    "max_login_attempts" INTEGER NOT NULL DEFAULT 5,
    "lockout_duration" INTEGER NOT NULL DEFAULT 30,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "password_policies_id_settings_fkey" FOREIGN KEY ("id_settings") REFERENCES "settings" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "backup_settings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_settings" TEXT NOT NULL,
    "auto_backup_enabled" BOOLEAN NOT NULL DEFAULT true,
    "backup_time" TEXT NOT NULL DEFAULT '02:00',
    "backup_frequency" TEXT NOT NULL DEFAULT 'DAILY',
    "retention_days" INTEGER NOT NULL DEFAULT 30,
    "backup_location" TEXT,
    "compress_backups" BOOLEAN NOT NULL DEFAULT true,
    "encrypt_backups" BOOLEAN NOT NULL DEFAULT true,
    "include_database" BOOLEAN NOT NULL DEFAULT true,
    "include_files" BOOLEAN NOT NULL DEFAULT true,
    "include_logs" BOOLEAN NOT NULL DEFAULT false,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "backup_settings_id_settings_fkey" FOREIGN KEY ("id_settings") REFERENCES "settings" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "audit_settings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_settings" TEXT NOT NULL,
    "log_retention_days" INTEGER NOT NULL DEFAULT 365,
    "audit_retention_days" INTEGER NOT NULL DEFAULT 2555,
    "audit_user_login" BOOLEAN NOT NULL DEFAULT true,
    "audit_user_logout" BOOLEAN NOT NULL DEFAULT true,
    "audit_data_changes" BOOLEAN NOT NULL DEFAULT true,
    "audit_financial_trans" BOOLEAN NOT NULL DEFAULT true,
    "audit_report_access" BOOLEAN NOT NULL DEFAULT true,
    "audit_system_config" BOOLEAN NOT NULL DEFAULT true,
    "audit_product_changes" BOOLEAN NOT NULL DEFAULT true,
    "audit_order_changes" BOOLEAN NOT NULL DEFAULT true,
    "audit_user_management" BOOLEAN NOT NULL DEFAULT true,
    "audit_backup_restore" BOOLEAN NOT NULL DEFAULT true,
    "log_level" TEXT NOT NULL DEFAULT 'INFO',
    "real_time_alerts" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "audit_settings_id_settings_fkey" FOREIGN KEY ("id_settings") REFERENCES "settings" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "notification_settings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_settings" TEXT NOT NULL,
    "email_enabled" BOOLEAN NOT NULL DEFAULT true,
    "smtp_server" TEXT,
    "smtp_port" INTEGER DEFAULT 587,
    "smtp_username" TEXT,
    "smtp_password" TEXT,
    "smtp_use_ssl" BOOLEAN NOT NULL DEFAULT true,
    "sms_enabled" BOOLEAN NOT NULL DEFAULT false,
    "sms_provider" TEXT,
    "sms_api_key" TEXT,
    "notify_low_stock" BOOLEAN NOT NULL DEFAULT true,
    "notify_expired_products" BOOLEAN NOT NULL DEFAULT true,
    "notify_new_orders" BOOLEAN NOT NULL DEFAULT true,
    "notify_failed_payments" BOOLEAN NOT NULL DEFAULT true,
    "notify_system_errors" BOOLEAN NOT NULL DEFAULT true,
    "low_stock_threshold" INTEGER NOT NULL DEFAULT 10,
    "expiry_alert_days" INTEGER NOT NULL DEFAULT 30,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "notification_settings_id_settings_fkey" FOREIGN KEY ("id_settings") REFERENCES "settings" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "tax_settings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_settings" TEXT NOT NULL,
    "default_tax_rate" DECIMAL NOT NULL DEFAULT 14.00,
    "tax_included_in_price" BOOLEAN NOT NULL DEFAULT true,
    "tax_number" TEXT,
    "invoice_prefix" TEXT NOT NULL DEFAULT 'FAC',
    "receipt_prefix" TEXT NOT NULL DEFAULT 'REC',
    "auto_generate_invoice" BOOLEAN NOT NULL DEFAULT true,
    "country_code" TEXT NOT NULL DEFAULT 'AO',
    "fiscal_year_start" TEXT NOT NULL DEFAULT '01-01',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "tax_settings_id_settings_fkey" FOREIGN KEY ("id_settings") REFERENCES "settings" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "audit_logs" (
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
    "id_company" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "audit_logs_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "users" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "audit_logs_id_company_fkey" FOREIGN KEY ("id_company") REFERENCES "companies" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_EmployeeToPermission" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_EmployeeToPermission_A_fkey" FOREIGN KEY ("A") REFERENCES "employees" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_EmployeeToPermission_B_fkey" FOREIGN KEY ("B") REFERENCES "permissions" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_RolePermissions" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_RolePermissions_A_fkey" FOREIGN KEY ("A") REFERENCES "permissions" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_RolePermissions_B_fkey" FOREIGN KEY ("B") REFERENCES "roles" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_NationalityToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_NationalityToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "nationalities" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_NationalityToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_Social_mediaToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_Social_mediaToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "social_medias" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_Social_mediaToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Address_id_user_key" ON "Address"("id_user");

-- CreateIndex
CREATE UNIQUE INDEX "Address_id_client_key" ON "Address"("id_client");

-- CreateIndex
CREATE UNIQUE INDEX "Address_id_location_key" ON "Address"("id_location");

-- CreateIndex
CREATE UNIQUE INDEX "companies_identity_key" ON "companies"("identity");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "clients_id_user_key" ON "clients"("id_user");

-- CreateIndex
CREATE UNIQUE INDEX "employees_id_user_key" ON "employees"("id_user");

-- CreateIndex
CREATE UNIQUE INDEX "employees_bi_key" ON "employees"("bi");

-- CreateIndex
CREATE UNIQUE INDEX "employees_employee_code_key" ON "employees"("employee_code");

-- CreateIndex
CREATE UNIQUE INDEX "assignments_id_employee_id_pharmacy_id_role_key" ON "assignments"("id_employee", "id_pharmacy", "id_role");

-- CreateIndex
CREATE UNIQUE INDEX "departments_id_company_name_key" ON "departments"("id_company", "name");

-- CreateIndex
CREATE UNIQUE INDEX "departments_id_company_code_key" ON "departments"("id_company", "code");

-- CreateIndex
CREATE UNIQUE INDEX "roles_id_company_name_key" ON "roles"("id_company", "name");

-- CreateIndex
CREATE UNIQUE INDEX "products_sku_key" ON "products"("sku");

-- CreateIndex
CREATE INDEX "stock_items_id_product_idx" ON "stock_items"("id_product");

-- CreateIndex
CREATE INDEX "stock_items_expires_at_idx" ON "stock_items"("expires_at");

-- CreateIndex
CREATE INDEX "stock_item_statuses_reference_id_idx" ON "stock_item_statuses"("reference_id");

-- CreateIndex
CREATE INDEX "stock_item_statuses_id_stock_item_idx" ON "stock_item_statuses"("id_stock_item");

-- CreateIndex
CREATE INDEX "stock_item_statuses_status_idx" ON "stock_item_statuses"("status");

-- CreateIndex
CREATE INDEX "stock_item_statuses_created_at_idx" ON "stock_item_statuses"("created_at");

-- CreateIndex
CREATE INDEX "stock_status_history_id_stock_item_idx" ON "stock_status_history"("id_stock_item");

-- CreateIndex
CREATE INDEX "stock_status_history_created_at_idx" ON "stock_status_history"("created_at");

-- CreateIndex
CREATE UNIQUE INDEX "nationalities_name_key" ON "nationalities"("name");

-- CreateIndex
CREATE UNIQUE INDEX "social_medias_name_key" ON "social_medias"("name");

-- CreateIndex
CREATE UNIQUE INDEX "password_policies_id_settings_key" ON "password_policies"("id_settings");

-- CreateIndex
CREATE UNIQUE INDEX "backup_settings_id_settings_key" ON "backup_settings"("id_settings");

-- CreateIndex
CREATE UNIQUE INDEX "audit_settings_id_settings_key" ON "audit_settings"("id_settings");

-- CreateIndex
CREATE UNIQUE INDEX "notification_settings_id_settings_key" ON "notification_settings"("id_settings");

-- CreateIndex
CREATE UNIQUE INDEX "tax_settings_id_settings_key" ON "tax_settings"("id_settings");

-- CreateIndex
CREATE INDEX "audit_logs_event_type_idx" ON "audit_logs"("event_type");

-- CreateIndex
CREATE INDEX "audit_logs_created_at_idx" ON "audit_logs"("created_at");

-- CreateIndex
CREATE INDEX "audit_logs_id_user_idx" ON "audit_logs"("id_user");

-- CreateIndex
CREATE INDEX "audit_logs_table_name_idx" ON "audit_logs"("table_name");

-- CreateIndex
CREATE UNIQUE INDEX "_EmployeeToPermission_AB_unique" ON "_EmployeeToPermission"("A", "B");

-- CreateIndex
CREATE INDEX "_EmployeeToPermission_B_index" ON "_EmployeeToPermission"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_RolePermissions_AB_unique" ON "_RolePermissions"("A", "B");

-- CreateIndex
CREATE INDEX "_RolePermissions_B_index" ON "_RolePermissions"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_NationalityToUser_AB_unique" ON "_NationalityToUser"("A", "B");

-- CreateIndex
CREATE INDEX "_NationalityToUser_B_index" ON "_NationalityToUser"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_Social_mediaToUser_AB_unique" ON "_Social_mediaToUser"("A", "B");

-- CreateIndex
CREATE INDEX "_Social_mediaToUser_B_index" ON "_Social_mediaToUser"("B");
