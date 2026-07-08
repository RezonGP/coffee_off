const { pool } = require("../config/db");

const getAllProducts = async (req, res, next) => {
  try {
    const { search, category } = req.query;

    const conditions = [];
    const values = [];

    if (search) {
      values.push(`%${search}%`);
      conditions.push(`(name iLIKE $${values.length} OR description iLIKE $${values.length})`);
    }

    if (category && category !== "all") {
      values.push(category);
      conditions.push(`category = $${values.length}`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const query = `SELECT * FROM products ${whereClause} ORDER BY created_at DESC`;

    const result = await pool.query(query, values);
    res.status(200).json({ success: true, count: result.rows.length, data: result.rows });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: `Không tìm thấy sản phẩm với ID: ${id}` });
    }
    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, image_url, category, is_available } = req.body;
    if (!name || !price) {
      return res.status(400).json({ success: false, message: "Tên sản phẩm và giá là bắt buộc" });
    }
    const result = await pool.query(
      `INSERT INTO products (name, description, price, image_url, category, is_available)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [name, description, price, image_url, category, is_available ?? true]
    );
    res.status(201).json({ success: true, message: "Tạo sản phẩm thành công", data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, price, image_url, category, is_available } = req.body;
    const result = await pool.query(
      `UPDATE products SET name=$1, description=$2, price=$3, image_url=$4, category=$5, is_available=$6, updated_at=NOW()
       WHERE id=$7 RETURNING *`,
      [name, description, price, image_url, category, is_available, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: `Không tìm thấy sản phẩm với ID: ${id}` });
    }
    res.status(200).json({ success: true, message: "Cập nhật thành công", data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM products WHERE id=$1 RETURNING id", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: `Không tìm thấy sản phẩm với ID: ${id}` });
    }
    res.status(200).json({ success: true, message: `Đã xóa sản phẩm ID: ${id}` });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };
