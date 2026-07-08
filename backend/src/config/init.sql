
CREATE TABLE IF NOT EXISTS products (
  id          SERIAL PRIMARY KEY,        -- Tự động tăng, khóa chính
  name        VARCHAR(255) NOT NULL,     
  description TEXT,                      
  price       DECIMAL(10, 2) NOT NULL,  
  image_url   TEXT,                     
  category    VARCHAR(100),              
  is_available BOOLEAN DEFAULT TRUE,   
  created_at  TIMESTAMP DEFAULT NOW(),  
  updated_at  TIMESTAMP DEFAULT NOW()   
);

INSERT INTO products (name, description, price, image_url, category) VALUES
  ('Cà Phê Sữa Đá', 'Cà phê phin truyền thống pha với sữa đặc và đá', 35000, 'https://placehold.co/400x300?text=Ca+Phe+Sua+Da', 'cold'),
  ('Bạc Xỉu', 'Nhiều sữa ít cà phê, thơm ngon béo ngậy', 30000, 'https://placehold.co/400x300?text=Bac+Xiu', 'cold'),
  ('Cà Phê Đen Nóng', 'Cà phê phin nguyên chất đậm đà', 25000, 'https://placehold.co/400x300?text=Ca+Phe+Den', 'hot'),
  ('Cà Phê Trứng', 'Đặc sản Hà Nội - cà phê phủ lớp kem trứng béo mịn', 45000, 'https://placehold.co/400x300?text=Ca+Phe+Trung', 'hot'),
  ('Bơ Đá Xay', 'Sinh tố bơ xay kem mịn mát lạnh', 55000, 'https://placehold.co/400x300?text=Bo+Da+Xay', 'blend');
