CREATE TABLE IF NOT EXISTS report_requests (
 id TEXT PRIMARY KEY,
 email_key TEXT NOT NULL,
 ip_key TEXT NOT NULL,
 fingerprint TEXT NOT NULL,
 created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS report_email ON report_requests(email_key,created_at);
CREATE INDEX IF NOT EXISTS report_ip ON report_requests(ip_key,created_at);
CREATE INDEX IF NOT EXISTS report_fingerprint ON report_requests(fingerprint,created_at);
CREATE INDEX IF NOT EXISTS report_time ON report_requests(created_at);
