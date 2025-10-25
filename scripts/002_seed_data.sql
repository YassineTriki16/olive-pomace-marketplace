-- Insert Tunisian cities
INSERT INTO cities (name, latitude, longitude) VALUES
('Tunis', 36.8065, 10.1815),
('Sfax', 34.7406, 10.7603),
('Sousse', 35.8256, 10.6369),
('Kairouan', 35.6781, 9.9197),
('Gafsa', 34.4258, 8.7839),
('Tozeur', 33.9197, 8.1353),
('Kebili', 33.7078, 8.9658),
('Tataouine', 32.9289, 10.4547),
('Medenine', 33.3547, 10.5047),
('Djerba', 33.8869, 10.9375),
('Bizerte', 37.2744, 9.8739),
('Nabeul', 36.4557, 10.7369),
('Hammamet', 36.3969, 10.6147),
('Monastir', 35.7695, 10.8347),
('Mahdia', 35.5047, 11.0625),
('Skhira', 34.7186, 10.5939),
('Gabes', 33.8869, 10.0975),
('Kerkennah', 34.5975, 11.2833)
ON CONFLICT (name) DO NOTHING;

-- Insert sample listings
INSERT INTO listings (seller_name, seller_phone, city, latitude, longitude, moisture_percent, quantity_tons, price_per_ton, status) VALUES
('Ahmed Ben Ali', '+216 98 123 456', 'Sfax', 34.7406, 10.7603, 28, 12, 450, 'active'),
('Fatima Karray', '+216 97 234 567', 'Sousse', 35.8256, 10.6369, 35, 8, 420, 'active'),
('Mohamed Trabelsi', '+216 96 345 678', 'Kairouan', 35.6781, 9.9197, 42, 5, 380, 'active'),
('Salim Gharbi', '+216 95 456 789', 'Gafsa', 34.4258, 8.7839, 25, 20, 480, 'active'),
('Leila Mansouri', '+216 94 567 890', 'Tozeur', 33.9197, 8.1353, 38, 6, 400, 'active'),
('Hassan Bouali', '+216 93 678 901', 'Kebili', 33.7078, 8.9658, 32, 15, 440, 'active'),
('Nadia Saidani', '+216 92 789 012', 'Tataouine', 32.9289, 10.4547, 45, 4, 360, 'active'),
('Karim Jebali', '+216 91 890 123', 'Medenine', 33.3547, 10.5047, 29, 18, 460, 'active'),
('Amira Zahra', '+216 90 901 234', 'Djerba', 33.8869, 10.9375, 36, 7, 410, 'active'),
('Rashid Hamdi', '+216 98 012 345', 'Bizerte', 37.2744, 9.8739, 31, 11, 470, 'active'),
('Samira Belhaj', '+216 97 123 456', 'Nabeul', 36.4557, 10.7369, 40, 9, 390, 'active'),
('Tarek Mzali', '+216 96 234 567', 'Hammamet', 36.3969, 10.6147, 27, 22, 490, 'active'),
('Hana Oueslati', '+216 95 345 678', 'Monastir', 35.7695, 10.8347, 44, 3, 370, 'active'),
('Bilel Chaabane', '+216 94 456 789', 'Mahdia', 35.5047, 11.0625, 33, 14, 430, 'active'),
('Zainab Romdhani', '+216 93 567 890', 'Gabes', 33.8869, 10.0975, 37, 10, 405, 'active');
