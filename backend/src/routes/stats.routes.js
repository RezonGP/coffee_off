const express = require("express");
const router = express.Router();
const { pool } = require("../config/db");

router.get("/", async (req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*)                                              AS total,
        COUNT(*) FILTER (WHERE is_available = true)          AS available,
        COUNT(*) FILTER (WHERE is_available = false)         AS unavailable,
        COUNT(*) FILTER (WHERE category = 'hot')             AS hot,
        COUNT(*) FILTER (WHERE category = 'cold')            AS cold,
        COUNT(*) FILTER (WHERE category = 'blend')           AS blend
      FROM products
    `);

    const raw = result.rows[0];
    const stats = Object.fromEntries(
      Object.entries(raw).map(([k, v]) => [k, Number(v)])
    );

    res.json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
