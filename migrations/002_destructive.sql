DROP TABLE legacy_audit;
ALTER TABLE customers ADD COLUMN tier TEXT NOT NULL;
