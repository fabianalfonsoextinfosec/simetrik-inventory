-- SQL to create the inventory table in the endpoint schema
-- Use this if you are not using Prisma migrations

CREATE SCHEMA IF NOT EXISTS endpoint;

CREATE TABLE "endpoint"."inventory" (
    "serial_number" TEXT NOT NULL,
    "device_name" TEXT NOT NULL,
    "hostname" TEXT,
    "device_type" TEXT,
    "operating_system" TEXT,
    "os_version" TEXT,
    "installed_applications" JSONB,
    "cpu" TEXT,
    "ram_gb" INTEGER,
    "storage_gb" INTEGER,
    "ip_address" TEXT,
    "mac_address" TEXT,
    "assigned_user" TEXT,
    "location" TEXT,
    "purchase_date" TIMESTAMP(3),
    "warranty_expiration" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'active',
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "inventory_pkey" PRIMARY KEY ("serial_number")
);

-- Indexes for performance as requested
CREATE INDEX "inventory_serial_number_idx" ON "endpoint"."inventory"("serial_number");
CREATE INDEX "inventory_device_name_idx" ON "endpoint"."inventory"("device_name");
