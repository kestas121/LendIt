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

    return { findByEmail, findRoleByName };
};
