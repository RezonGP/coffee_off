CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(255) DEFAULT 'Khách hàng',
  total_amount DECIMAL(12, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'completed',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id) ON DELETE CASCADE,
  product_id INT REFERENCES products(id) ON DELETE SET NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL
);

-- Insert một vài đơn hàng mẫu để Dashboard hiển thị số liệu doanh thu ban đầu
INSERT INTO orders (customer_name, total_amount, created_at) VALUES
  ('Nguyễn Văn A', 95000, NOW() - INTERVAL '2 days'),
  ('Trần Thị B', 60000, NOW() - INTERVAL '1 days'),
  ('Lê Hoàng C', 35000, NOW());

-- Thêm các mặt hàng tương ứng cho đơn mẫu
INSERT INTO order_items (order_id, product_id, quantity, price) VALUES
  (1, 1, 2, 35000), -- 2 Cà Phê Sữa Đá (70k)
  (1, 3, 1, 25000), -- 1 Cà Phê Đen Nóng (25k)
  (2, 2, 2, 30000), -- 2 Bạc Xỉu (60k)
  (3, 1, 1, 35000); -- 1 Cà Phê Sữa Đá (35k)
