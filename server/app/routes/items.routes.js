import { Router } from "express";

import pool from "../database/database.js";

const router = Router();

router.get("/", async (req, res) => {
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";

    const baseSelect = `
        SELECT id, owner_id, category_id, title, description, city, image_url, status, created_at, updated_at
        FROM items
    `;

    if (!q) {
        const { rows } = await pool.query(
            `${baseSelect} ORDER BY created_at DESC`,
        );
        return res.json(rows);
    }

    const { rows } = await pool.query(
        `${baseSelect}
        WHERE title ILIKE $1 OR description ILIKE $1
        ORDER BY created_at DESC`,
        [`%${q}%`],
    );

    return res.json(rows);
});

export default router;
