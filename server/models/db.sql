SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;
SET FOREIGN_KEY_CHECKS = 1;
CREATE TABLE users (
  id         INT           NOT NULL AUTO_INCREMENT,
  name       VARCHAR(100)  NOT NULL,
  email      VARCHAR(100)  NOT NULL,
  password   VARCHAR(255)  NOT NULL,
  created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE products (
  id          INT            NOT NULL AUTO_INCREMENT,
  name        VARCHAR(200)   NOT NULL,
  description TEXT,
  price       DECIMAL(10,2)  NOT NULL,
  image_url   VARCHAR(500)   DEFAULT NULL,
  stock       INT            NOT NULL DEFAULT 0,
  category    VARCHAR(100)   DEFAULT NULL,
  created_at  TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_products_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE cart_items (
  id         INT  NOT NULL AUTO_INCREMENT,
  user_id    INT  NOT NULL,
  product_id INT  NOT NULL,
  quantity   INT  NOT NULL DEFAULT 1,
  PRIMARY KEY (id),
  UNIQUE KEY uq_cart_user_product (user_id, product_id),
  KEY idx_cart_user_id (user_id),
  KEY idx_cart_product_id (product_id),
  CONSTRAINT fk_cart_user    FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_cart_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE orders (
  id          INT           NOT NULL AUTO_INCREMENT,
  user_id     INT           NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  status      ENUM('pending','confirmed','shipped','delivered') NOT NULL DEFAULT 'pending',
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_orders_user_id (user_id),
  KEY idx_orders_status  (status),
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE order_items (
  id         INT           NOT NULL AUTO_INCREMENT,
  order_id   INT           NOT NULL,
  product_id INT           NOT NULL,
  quantity   INT           NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (id),
  KEY idx_order_items_order_id   (order_id),
  KEY idx_order_items_product_id (product_id),
  CONSTRAINT fk_order_items_order   FOREIGN KEY (order_id)   REFERENCES orders(id)   ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_order_items_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
INSERT INTO products (name, description, price, image_url, stock, category) VALUES

('Wireless Headphones',
 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound. Perfect for music, calls, and work from home.',
 2999.00,
 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format',
 50,
 'Electronics'),

('Running Shoes',
 'Lightweight and breathable running shoes designed for daily training. Cushioned sole provides maximum comfort for long-distance runs.',
 1499.00,
 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format',
 100,
 'Footwear'),

('Laptop Backpack',
 'Water-resistant 30-litre travel backpack with padded 15.6-inch laptop compartment, USB charging port, and multiple organiser pockets.',
 899.00,
 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format',
 75,
 'Bags'),

('Smart Watch',
 'Feature-packed smartwatch with heart rate monitoring, sleep tracking, GPS, and 7-day battery. Compatible with Android and iOS.',
 3999.00,
 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format',
 30,
 'Electronics'),

('Coffee Maker',
 'Automatic drip coffee maker with programmable 24-hour timer, keep-warm plate, and brew-strength selector. Makes up to 12 cups.',
 1299.00,
 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format',
 40,
 'Kitchen'),

('Polarised Sunglasses',
 'UV400 polarised sunglasses with scratch-resistant lenses and lightweight TR90 frame. Ideal for driving, beach, and outdoor activities.',
 699.00,
 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format',
 60,
 'Accessories');
SELECT '========================================' AS '';
SELECT 'ShopApp Database Setup Complete!' AS Status;
SELECT '========================================' AS '';
SELECT
  TABLE_NAME          AS 'Table Created',
  TABLE_ROWS          AS 'Rows',
  CREATE_TIME         AS 'Created At'
FROM
  information_schema.TABLES
WHERE
  TABLE_SCHEMA = 'ecommerce_db'
ORDER BY
  CREATE_TIME;
SELECT '' AS '';
SELECT CONCAT('Total products seeded: ', COUNT(*)) AS 'Seed Check' FROM products;
SELECT '' AS '';
SELECT id, name, price, stock, category FROM products ORDER BY id