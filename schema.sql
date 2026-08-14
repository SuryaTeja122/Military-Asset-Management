-- Military Asset Management System
-- PostgreSQL database schema
-- Database: kristallball_db

CREATE TABLE IF NOT EXISTS bases (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    location VARCHAR(200) NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(30) NOT NULL CHECK (
        role IN ('ADMIN', 'BASE_COMMANDER', 'LOGISTICS_OFFICER')
    ),
    base_id INTEGER REFERENCES bases(id)
);

CREATE TABLE IF NOT EXISTS equipment_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(30) NOT NULL CHECK (
        category IN ('WEAPON', 'VEHICLE', 'AMMUNITION')
    )
);

CREATE TABLE IF NOT EXISTS purchases (
    id SERIAL PRIMARY KEY,
    base_id INTEGER NOT NULL REFERENCES bases(id),
    equipment_type_id INTEGER NOT NULL REFERENCES equipment_types(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0)
);

CREATE TABLE IF NOT EXISTS transfers (
    id SERIAL PRIMARY KEY,
    source_base_id INTEGER NOT NULL REFERENCES bases(id),
    destination_base_id INTEGER NOT NULL REFERENCES bases(id),
    equipment_type_id INTEGER NOT NULL REFERENCES equipment_types(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    status VARCHAR(30) NOT NULL DEFAULT 'COMPLETED',
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    initiated_by INTEGER REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS assignments (
    id SERIAL PRIMARY KEY,
    base_id INTEGER NOT NULL REFERENCES bases(id),
    equipment_type_id INTEGER NOT NULL REFERENCES equipment_types(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    personnel_name VARCHAR(150) NOT NULL
);

CREATE TABLE IF NOT EXISTS expenditures (
    id SERIAL PRIMARY KEY,
    base_id INTEGER NOT NULL REFERENCES bases(id),
    equipment_type_id INTEGER NOT NULL REFERENCES equipment_types(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    reason VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    action VARCHAR(100) NOT NULL,
    details TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_base_id
    ON users(base_id);

CREATE INDEX IF NOT EXISTS idx_purchases_base_id
    ON purchases(base_id);

CREATE INDEX IF NOT EXISTS idx_purchases_equipment_type_id
    ON purchases(equipment_type_id);

CREATE INDEX IF NOT EXISTS idx_transfers_source_base_id
    ON transfers(source_base_id);

CREATE INDEX IF NOT EXISTS idx_transfers_destination_base_id
    ON transfers(destination_base_id);

CREATE INDEX IF NOT EXISTS idx_transfers_equipment_type_id
    ON transfers(equipment_type_id);

CREATE INDEX IF NOT EXISTS idx_assignments_base_id
    ON assignments(base_id);

CREATE INDEX IF NOT EXISTS idx_assignments_equipment_type_id
    ON assignments(equipment_type_id);

CREATE INDEX IF NOT EXISTS idx_expenditures_base_id
    ON expenditures(base_id);

CREATE INDEX IF NOT EXISTS idx_expenditures_equipment_type_id
    ON expenditures(equipment_type_id);

CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at
    ON audit_logs(created_at);
