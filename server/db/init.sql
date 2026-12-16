
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- 1. ROLES

CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name VARCHAR(50) NOT NULL UNIQUE,

    description TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. PERMISSIONS

CREATE TABLE permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name VARCHAR(100) NOT NULL UNIQUE,

    description TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. ROLE PERMISSIONS

CREATE TABLE role_permissions (
    role_id UUID NOT NULL
        REFERENCES roles(id) ON DELETE CASCADE,

    permission_id UUID NOT NULL
        REFERENCES permissions(id) ON DELETE CASCADE,

    PRIMARY KEY (role_id, permission_id)
);

-- 4. USERS

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    role_id UUID NOT NULL
        REFERENCES roles(id) ON DELETE RESTRICT,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(255) NOT NULL,

    password_hash TEXT NOT NULL,

    failed_login_attempts INTEGER NOT NULL DEFAULT 0,

    locked_until TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT users_name_not_empty
        CHECK (LENGTH(TRIM(name)) > 0),

    CONSTRAINT users_email_not_empty
        CHECK (LENGTH(TRIM(email)) > 0),

    CONSTRAINT users_failed_attempts_nonnegative
        CHECK (failed_login_attempts >= 0)
);

CREATE UNIQUE INDEX users_email_unique_idx
ON users (LOWER(email));

-- 5. CATEGORIES

CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name VARCHAR(100) NOT NULL UNIQUE,

    description TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT categories_name_not_empty
        CHECK (LENGTH(TRIM(name)) > 0)
);

-- 6. ITEMS

CREATE TABLE items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    owner_id UUID NOT NULL
        REFERENCES users(id) ON DELETE CASCADE,

    category_id UUID NOT NULL
        REFERENCES categories(id) ON DELETE RESTRICT,

    title VARCHAR(200) NOT NULL,

    description TEXT NOT NULL,

    city VARCHAR(100),

    image_url TEXT,

    status VARCHAR(20) NOT NULL DEFAULT 'available',

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT items_title_not_empty
        CHECK (LENGTH(TRIM(title)) > 0),

    CONSTRAINT items_description_not_empty
        CHECK (LENGTH(TRIM(description)) > 0),

    CONSTRAINT items_status_check
        CHECK (status IN ('available', 'loaned'))
);


CREATE INDEX items_owner_id_idx
ON items(owner_id);

CREATE INDEX items_category_id_idx
ON items(category_id);

CREATE INDEX items_city_idx
ON items(city);

CREATE INDEX items_status_idx
ON items(status);

CREATE INDEX items_created_at_idx
ON items(created_at);

CREATE INDEX items_title_lower_idx
ON items(LOWER(title));

CREATE INDEX items_title_trgm_idx
ON items USING GIN (title gin_trgm_ops);

CREATE INDEX items_description_trgm_idx
ON items USING GIN (description gin_trgm_ops);

