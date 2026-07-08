CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO users (email, password_hash)
VALUES (
  'admin@coffee.com',
  '$2b$10$oQ.L.h/epZaseVGzLJ6DD.WxDVPpvdLxLeCbajNcr3FjC88YgAorm'
) ON CONFLICT (email) DO NOTHING;
