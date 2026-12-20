export const createUsersRepository = (pool) => {
    const findByEmail = async (email) => {
        const result = await pool.query(
            `SELECT id, name, email
            FROM users
            WHERE LOWER(email) = LOWER($1)
            `,
            [email],
        );

        return result.rows[0] ?? null;
    };

    const findRoleByName = async (roleName) => {
        const result = await pool.query(
            `SELECT id, name
            FROM roles
            WHERE name = ($1)
            `,
            [roleName],
        );

        return result.rows[0] ?? null;
    };

    // naudotojo sukūrimas
    const createUser = async ({ roleId, name, email, passwordHash }) => {
        const result = await pool.query(
            `INSERT INTO users (role_id, name, email, password_hash, is_active)
            VALUES ($1, $2, $3, $4, FALSE)
            RETURNING id, name, email, is_active
            `,
            [roleId, name, email, passwordHash],
        );

        return result.rows[0];
    };

    return { findByEmail, findRoleByName, createUser };
};
