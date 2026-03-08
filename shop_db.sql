
-- Таблица пользователей
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
	number VARCHAR(100)NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Таблица товаров
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    description TEXT, --описание
    category VARCHAR(100),
    image_url TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Таблица корзины
CREATE TABLE cart (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER DEFAULT 1, --количество
    added_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO products (name, price, description, category, image_url) VALUES
-- КОНЬКИ BAURE (BAUER)
('Bauer Vapor 3X', 24990, 'Хоккейные коньки Bauer Vapor 3X, жесткость 75, термоформуемая посадка', 'коньки', '/images/bauer-vapor-3x.jpg'),
('Bauer Supreme M5 Pro', 42990, 'Профессиональные коньки Bauer Supreme M5 Pro, композитный материал, максимальная защита', 'коньки', '/images/bauer-supreme-m5.jpg'),
('Bauer Vapor Hyperlite', 64990, 'Элитные коньки Bauer Vapor Hyperlite, углеволокно, профессиональный уровень', 'коньки', '/images/bauer-hyperlite.jpg'),
('Bauer Nexus 2N', 35990, 'Коньки Bauer Nexus 2N, анатомическая колодка для широкой стопы', 'коньки', '/images/bauer-nexus-2n.jpg'),
('Bauer Vapor X3.7', 17990, 'Любительские коньки Bauer Vapor X3.7, отличный выбор для начинающих', 'коньки', '/images/bauer-x37.jpg'),

-- КОНЬКИ CCM
('CCM Jetspeed FT6 Pro', 79990, 'Топовые коньки CCM Jetspeed FT6 Pro, профессиональная модель, максимальная производительность', 'коньки', '/images/ccm-ft6-pro.jpg'),
('CCM Tacks AS-V Pro', 54990, 'Профессиональные коньки CCM Tacks AS-V Pro, жесткая поддержка и защита', 'коньки', '/images/ccm-asv-pro.jpg'),
('CCM Jetspeed FT485', 32990, 'Коньки CCM Jetspeed FT485, полупрофессиональный уровень, отличная маневренность', 'коньки', '/images/ccm-ft485.jpg'),
('CCM Ribcor 90K', 39990, 'Коньки CCM Ribcor 90K, гибкая посадка для быстрых поворотов', 'коньки', '/images/ccm-90k.jpg'),
('CCM Tacks 9060', 21990, 'Любительские коньки CCM Tacks 9060, надежность и комфорт', 'коньки', '/images/ccm-9060.jpg'),
('CCM Jetspeed FT4 Pro', 45990, 'Профессиональные коньки CCM Jetspeed FT4 Pro, предыдущее поколение топ-модели', 'коньки', '/images/ccm-ft4-pro.jpg'),

-- АКСЕССУАРЫ ДЛЯ КОНЬКОВ
('Bauer лезвия LS5', 5990, 'Сменные лезвия Bauer LS5 для коньков Vapor и Supreme', 'аксессуары', '/images/bauer-ls5.jpg'),
('CCM лезвия SpeedBlade', 6490, 'Сменные лезвия CCM SpeedBlade для коньков Jetspeed', 'аксессуары', '/images/ccm-speedblade.jpg'),
('Bauer термочехлы', 1890, 'Термочехлы для защиты лезвий Bauer', 'аксессуары', '/images/bauer-cover.jpg'),
('CCM сумка для коньков', 2490, 'Сумка для переноски коньков CCM', 'аксессуары', '/images/ccm-bag.jpg'),

-- ДЕТСКИЕ КОНЬКИ
('Bauer Vapor XLP детские', 8990, 'Детские хоккейные коньки Bauer Vapor XLP, для начинающих', 'детские', '/images/bauer-kids.jpg'),
('CCM Jetspeed FT2 детские', 10990, 'Детские коньки CCM Jetspeed FT2, регулировка размера', 'детские', '/images/ccm-kids.jpg');

-- Проверяем, что добавилось
SELECT * FROM products ORDER BY id;