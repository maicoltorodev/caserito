-- Limpiar datos previos
TRUNCATE categories, menu_items, testimonials, restaurant_info CASCADE;

-- Insertar usuario admin (caserito / Chavela0987$)
INSERT INTO admin_users (username, password_hash, role) VALUES 
('admin_caserito', '$2b$12$bDrxDa3XaehzxaQ1qjwBCeGuDVsr5HM1fK5z5b5FutZcJ7Zpqo5oq', 'admin')
ON CONFLICT (username) DO NOTHING;

-- Insertar categorías caseras
INSERT INTO categories (name, description, order_index, is_active) VALUES 
('Entradas y Caldos', 'Para empezar con el calor del hogar', 1, true),
('Almuerzos Ejecutivos', 'El balance perfecto para tu día', 2, true),
('Bandejas Especiales', 'Nuestra sazón en porciones generosas', 3, true),
('Parrilla y Carnes', 'Al carbón con el toque caserito', 4, true),
('Jugos y Bebidas', 'Refrescantes y naturales', 5, true),
('Postres Caseros', 'Dulces recuerdos de la abuela', 6, true);

-- Insertar productos del menú casero
-- Categoría: Entradas
INSERT INTO menu_items (category_id, name, description, price, image_url, order_index, tag) VALUES 
((SELECT id FROM categories WHERE name = 'Entradas y Caldos'), 'Empanaditas de la Casa', '6 empanaditas crunchis acompañadas de ají casero artesanal', 12000, '/images/menu/empanadas.webp', 1, 'Favoritas'),
((SELECT id FROM categories WHERE name = 'Entradas y Caldos'), 'Caldo de Costilla', 'Sopa tradicional con costilla de res, papa y cilantro. Levanta cualquier ánimo', 15000, '/images/menu/caldo.webp', 2, 'Clásico'),
((SELECT id FROM categories WHERE name = 'Entradas y Caldos'), 'Chicharrón con Patacón', 'Tocineta crujiente acompañada de patacones de plátano verde', 18000, '/images/menu/chicharron.webp', 3, NULL);

-- Categoría: Bandejas Especiales
INSERT INTO menu_items (category_id, name, description, price, image_url, order_index, tag) VALUES 
((SELECT id FROM categories WHERE name = 'Bandejas Especiales'), 'Bandeja Paisa Caserito', 'Fríjoles, arroz, carne molida, chicharrón, huevo, tajada, chorizo y aguacate', 35000, '/images/menu/bandeja_paisa.webp', 1, 'Más Pedido'),
((SELECT id FROM categories WHERE name = 'Bandejas Especiales'), 'Ajiaco Santafereño', 'Sopa de tres tipos de papas, pollo desmechado, mazorca, guascas, crema y alcaparras', 32000, '/images/menu/ajiaco.webp', 2, 'Tradicional'),
((SELECT id FROM categories WHERE name = 'Bandejas Especiales'), 'Sobrebarriga al Horno', 'Tierna sobrebarriga bañada en salsa criolla de la casa, servida con arroz y yuca', 34000, '/images/menu/sobrebarriga.webp', 3, 'Recomendado');

-- Categoría: Parrilla
INSERT INTO menu_items (category_id, name, description, price, image_url, order_index, tag) VALUES 
((SELECT id FROM categories WHERE name = 'Parrilla y Carnes'), 'Punta de Anca', '300g de carne premium a la parrilla acompañada de papa salada y ensalada fresca', 42000, '/images/menu/punta_anca.webp', 1, NULL),
((SELECT id FROM categories WHERE name = 'Parrilla y Carnes'), 'Chuleta Valluna', 'Chuleta de cerdo apanada y dorada, servida con arroz, fríjol y ensalada', 28000, '/images/menu/chuleta.webp', 2, NULL);

-- Categoría: Postres
INSERT INTO menu_items (category_id, name, description, price, image_url, order_index, tag) VALUES 
((SELECT id FROM categories WHERE name = 'Postres Caseros'), 'Arroz con Leche', 'Cremoso arroz con leche con pasas y un toque de canela', 8000, '/images/menu/arroz_leche.webp', 1, 'Dulce Hogar'),
((SELECT id FROM categories WHERE name = 'Postres Caseros'), 'Brevas con Queso', 'Brevas caladas acompañadas de queso campesino fresco', 9500, '/images/menu/brevas.webp', 2, NULL),
((SELECT id FROM categories WHERE name = 'Postres Caseros'), 'Cuajada con Melado', 'Postre tradicional de cuajada fresca bañada en melado de panela', 8500, '/images/menu/cuajada.webp', 3, NULL);

-- Información del restaurante
INSERT INTO restaurant_info (key, value) VALUES 
('name', 'Restaurante Caserito'),
('description', 'Sabor tradicional hecho en casa con amor. Desde 1993 deleitando paladares con la mejor sazón casera.'),
('phone', '+57 312 456 7890'),
('address', 'Calle de la Sazón #15-84, Bogotá, Colombia'),
('instagram', 'caserito.restaurante'),
('whatsapp', 'https://wa.me/573124567890'),
('hours_week', 'Lun - Sáb: 11:30 AM - 4:00 PM'),
('hours_weekend', 'Dom: 11:30 AM - 5:00 PM'),
('hours_sunday', 'Festivos: 11:30 AM - 5:00 PM');

-- Testimonios
INSERT INTO testimonials (customer_name, rating, comment, is_approved) VALUES 
('Doña Martha', 5, 'El ajiaco sabe tal cual como el que me hacía mi mamá. El servicio es excelente y el lugar muy acogedor.', true),
('Juan Carlos', 5, 'La mejor bandeja paisa del sector. Porciones generosas y el chicharrón está en su punto.', true),
('Andrés Felipe', 5, 'Un lugar confiable para almorzar rico todos los días. La sazón casera nunca falla.', true);
