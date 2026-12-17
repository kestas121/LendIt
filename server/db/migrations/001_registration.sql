BEGIN;

-- Paskyros aktyvumo būsena
ALTER TABLE users
ADD COLUMN IF NOT EXISTs is_active BOOLEAN NOT NULL DEFAULT FALSE;

-- Registruoto naudotojo rolė
INSERT INTO
    roles (name, description)
VALUES
    ('user', 'Registruotas naudotojas')
ON CONFLICT (name) DO NOTHING;

COMMIT;