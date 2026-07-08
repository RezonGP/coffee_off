const express = require("express");
const router = express.Router();
const { pool } = require("../config/db");

router.get("/", async (req, res, next) => {
  try {
    const [productRes, orderRes] = await Promise.all([
      pool.query(`
        SELECT
          COUNT(*)                                              AS total,
          COUNT(*) FILTER (WHERE is_available = true)          AS available,
          COUNT(*) FILTER (WHERE is_available = false)         AS unavailable,
          COUNT(*) FILTER (WHERE category = 'hot')             AS hot,
          COUNT(*) FILTER (WHERE category = 'cold')            AS cold,
          COUNT(*) FILTER (WHERE category = 'blend')           AS blend
        FROM products
      `),
      pool.query(`
        SELECT COALESCE(SUM(total_amount), 0) AS revenue FROM orders
      `)
    ]);

    const rawProducts = productRes.rows[0];
    const revenue = Number(orderRes.rows[0].revenue);

    const stats = {
      ...Object.fromEntries(
        Object.entries(rawProducts).map(([k, v]) => [k, Number(v)])
      ),
      revenue,
    };

    res.json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
