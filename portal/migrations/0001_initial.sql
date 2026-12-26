PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS clients (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 name TEXT NOT NULL,
 slug TEXT NOT NULL UNIQUE,
 facility_type TEXT NOT NULL CHECK(facility_type IN ('existing','clinic','lab','hospital')),
 plan_tier TEXT NOT NULL CHECK(plan_tier IN ('addon','clinic','lab','hospital')),
 area TEXT NOT NULL,
 phone TEXT NOT NULL DEFAULT '',
 whatsapp TEXT NOT NULL DEFAULT '',
 website_url TEXT NOT NULL DEFAULT '',
 content_json TEXT NOT NULL DEFAULT '{}',
 status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','archived')),
 created_at TEXT NOT NULL,
 updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_clients_status ON clients(status);
CREATE TABLE IF NOT EXISTS inquiries (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 clinic_name TEXT NOT NULL,
 contact_name TEXT NOT NULL,
 phone TEXT NOT NULL,
 facility_type TEXT NOT NULL,
 language TEXT NOT NULL DEFAULT 'English',
 message TEXT NOT NULL DEFAULT '',
 plan TEXT NOT NULL DEFAULT '',
 status TEXT NOT NULL DEFAULT 'new',
 created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_inquiries_created ON inquiries(created_at DESC);
CREATE TABLE IF NOT EXISTS rate_limits (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 bucket TEXT NOT NULL,
 created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_rate_limits_bucket_created ON rate_limits(bucket,created_at);
