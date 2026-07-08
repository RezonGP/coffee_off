-- Xóa toàn bộ sản phẩm cũ
TRUNCATE products RESTART IDENTITY CASCADE;

-- Thêm các sản phẩm thực tế từ menu 23HAITA MATCHA
INSERT INTO products (name, description, price, image_url, category) VALUES
  -- 1. SPECIAL MATCHA (Category: matcha)
  ('Matcha Latte đá', 'Matcha kết hợp sữa tươi đá mát lạnh', 23000, 'https://placehold.co/400x300/033F15/ffffff?text=Matcha+Latte+Da', 'matcha'),
  ('Matcha Latte nóng', 'Matcha kết hợp sữa tươi nóng thơm béo', 30000, 'https://placehold.co/400x300/033F15/ffffff?text=Matcha+Latte+Nong', 'matcha'),
  ('Matcha Cold Whisk đá', 'Matcha đánh lạnh thanh mát ngọt dịu', 25000, 'https://placehold.co/400x300/033F15/ffffff?text=Matcha+Cold+Whisk', 'matcha'),
  ('Matcha Cold Whisk nóng', 'Matcha đánh nóng đậm hương thơm dịu', 35000, 'https://placehold.co/400x300/033F15/ffffff?text=Matcha+Cold+Whisk', 'matcha'),
  ('Matcha Dâu đá', 'Matcha tươi kết hợp mứt dâu tây ngọt ngào', 25000, 'https://placehold.co/400x300/033F15/ffffff?text=Matcha+Dau', 'matcha'),
  ('Matcha Dâu nóng', 'Matcha tươi kết hợp mứt dâu ấm áp', 32000, 'https://placehold.co/400x300/033F15/ffffff?text=Matcha+Dau', 'matcha'),
  ('Matcha Caramel đá', 'Matcha thơm béo quyện cùng sốt caramel', 25000, 'https://placehold.co/400x300/033F15/ffffff?text=Matcha+Caramel', 'matcha'),
  ('Matcha Caramel nóng', 'Matcha ấm áp quyện cùng sốt caramel ngọt ngào', 32000, 'https://placehold.co/400x300/033F15/ffffff?text=Matcha+Caramel', 'matcha'),

  -- 2. CÀ PHÊ (Category: coffee)
  ('Cà phê đá', 'Cà phê truyền thống nguyên chất pha phin', 14000, 'https://placehold.co/400x300/033F15/ffffff?text=Ca+Phe+Da', 'coffee'),
  ('Cà phê sữa', 'Cà phê truyền thống pha sữa đặc thơm ngọt', 16000, 'https://placehold.co/400x300/033F15/ffffff?text=Ca+Phe+Sua', 'coffee'),
  ('Bạc xỉu', 'Nhiều sữa tươi ít cà phê thơm ngậy', 20000, 'https://placehold.co/400x300/033F15/ffffff?text=Bac+Xiu', 'coffee'),
  ('Cà phê muối', 'Cà phê muối béo mặn độc đáo', 20000, 'https://placehold.co/400x300/033F15/ffffff?text=Ca+Phe+Muoi', 'coffee'),
  ('Cà phê sữa tươi sương sáo', 'Sự kết hợp mới lạ của cà phê sữa và sương sáo thanh mát', 23000, 'https://placehold.co/400x300/033F15/ffffff?text=Sua+Tuoi+Suong+Sao', 'coffee'),

  -- 3. CACAO (Category: cacao)
  ('Cacao sữa', 'Cacao đậm đà pha với sữa ngọt dịu', 30000, 'https://placehold.co/400x300/033F15/ffffff?text=Cacao+Sua', 'cacao'),
  ('Cacao mint', 'Cacao kết hợp hương bạc hà mát lạnh sảng khoái', 35000, 'https://placehold.co/400x300/033F15/ffffff?text=Cacao+Mint', 'cacao'),
  ('Cacao 23HAITA', 'Cacao đặc sản mang hương vị đặc trưng riêng biệt', 32000, 'https://placehold.co/400x300/033F15/ffffff?text=Cacao+23HAITA', 'cacao'),

  -- 4. TRÀ/ TRÀ SỮA (Category: tea)
  ('Hồng trà/ Hồng trà sữa', 'Trà đen truyền thống thanh mát béo ngậy', 23000, 'https://placehold.co/400x300/033F15/ffffff?text=Hong+Tra+Sua', 'tea'),
  ('Trà đào/ Trà sữa đào', 'Hương vị đào tươi mát kết hợp thạch đào giòn dẻo', 25000, 'https://placehold.co/400x300/033F15/ffffff?text=Tra+Dao', 'tea'),
  ('Trà dâu/ Trà sữa dâu', 'Hương vị dâu thơm ngon, chua ngọt thanh mát', 25000, 'https://placehold.co/400x300/033F15/ffffff?text=Tra+Dau', 'tea'),
  ('Trà sữa 23HAITA', 'Trà sữa đậm vị đặc trưng riêng của quán', 28000, 'https://placehold.co/400x300/033F15/ffffff?text=Tra+Sua+23HAITA', 'tea'),

  -- 5. ĐÁ XAY (Category: blend)
  ('Dâu đá xay', 'Dâu tây tươi mát xay mịn cùng đá', 35000, 'https://placehold.co/400x300/033F15/ffffff?text=Dau+Da+Xay', 'blend'),
  ('Matcha đá xay', 'Matcha thơm lừng xay cùng sữa và đá viên', 35000, 'https://placehold.co/400x300/033F15/ffffff?text=Matcha+Da+Xay', 'blend'),
  ('Chocolate đá xay', 'Chocolate đậm vị xay mịn mát lạnh béo ngậy', 35000, 'https://placehold.co/400x300/033F15/ffffff?text=Chocolate+Da+Xay', 'blend'),
  ('Oreo đá xay', 'Bánh Oreo xay mịn cùng sữa và kem béo', 37000, 'https://placehold.co/400x300/033F15/ffffff?text=Oreo+Da+Xay', 'blend'),

  -- 6. TOPPING (Category: topping)
  ('Kem muối caramel', 'Topping kem muối béo ngậy mặn ngọt caramel', 5000, 'https://placehold.co/400x300/033F15/ffffff?text=Kem+Muoi', 'topping'),
  ('Trân châu trắng', 'Trân châu trắng giòn sần sật', 5000, 'https://placehold.co/400x300/033F15/ffffff?text=Tran+Chau', 'topping'),
  ('Sương sáo', 'Thạch sương sáo thanh mát giải nhiệt', 5000, 'https://placehold.co/400x300/033F15/ffffff?text=Suong+Sao', 'topping'),
  ('Tàu hủ', 'Tàu hủ mềm mịn mướt mát béo nhẹ', 5000, 'https://placehold.co/400x300/033F15/ffffff?text=Tau+Hu', 'topping');
