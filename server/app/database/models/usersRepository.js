import pool from "../database.js";

const findById = async (id) => {
    const result = await pool.query(
        `SELECT users.id, users.email, users.role FROM users WHERE id = $1`,
        [id],
    );
    return result;
};

const findByEmail = async (email) => {
    const result = await pool.query(
        `SELECT users.id, users.password_hash, users.email, failed_login_attempts, locked_until FROM users WHERE email = $1`,
        [email],
    );
    return result.rows[0] ?? null;
};

const updateFailedAttempts = async (email, attempts) => {
    const result = await pool.query(`UPDATE users
SET failed_login_attempts = $1
WHERE email = $2`, [attempts, email]);
}

const lockAccount = async (userId) => {
    return pool.query(
        `UPDATE users
         SET failed_login_attempts = 0, locked_until = NOW() + INTERVAL '1 minute'
         WHERE id = $1`,
        [userId]
    );
};

export default { findByEmail, findById, updateFailedAttempts, lockAccount };



