const { pool } = require("../config/db");

const createOrder = async (req, res, next) => {
  const client = await pool.connect();
  try {
    const { items, customer_name } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: "Giỏ hàng không có sản phẩm" });
    }

    await client.query("BEGIN");

    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const orderResult = await client.query(
      `INSERT INTO orders (customer_name, total_amount)
       VALUES ($1, $2) RETURNING *`,
      [customer_name || "Khách hàng", totalAmount]
    );
    const orderId = orderResult.rows[0].id;

    for (const item of items) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, quantity, price)
         VALUES ($1, $2, $3, $4)`,
        [orderId, item.id, item.quantity, item.price]
      );
    }

    await client.query("COMMIT");

    res.status(201).json({
      success: true,
      message: "Đặt hàng thành công!",
      orderId,
    });
  } catch (error) {
    await client.query("ROLLBACK");
    next(error);
  } finally {
    client.release();
  }
};

const getAllOrders = async (req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT
        o.id,
        o.customer_name,
        o.total_amount,
        o.created_at,
        json_agg(
          json_build_object(
            'product_name', COALESCE(p.name, 'Sản phẩm đã xóa'),
            'quantity', oi.quantity,
            'price', oi.price
          )
        ) AS items
      FROM orders o
      JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `);

    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createOrder, getAllOrders };
