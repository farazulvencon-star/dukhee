-- ওষুধের দোকান (ইউজার: "ই-কমার্সের মতো, ওষুধ অ্যাডমিন প্যানেল থেকে যোগ হবে, ইউজার নাম-নম্বর-ঠিকানা দিয়ে অর্ডার করবে")।
-- অনলাইন পেমেন্ট নেই — ওষুধ হাতে পেয়ে টাকা। প্রেসক্রিপশনের ওষুধ (rx_required) থাকলে অর্ডারে প্রেসক্রিপশনের ছবি বাধ্যতামূলক।
-- দাম সবসময় সার্ভারে medicines থেকে নেওয়া হয় (ব্রাউজারের দাম বিশ্বাস করা হয় না); order_items-এ তখনকার নাম ও দাম রেখে দেওয়া হয়।
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS medicines (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,              -- ব্র্যান্ডের নাম (যেমন Napa 500)
  name_bn VARCHAR(160) NULL,
  generic VARCHAR(200) NOT NULL,           -- জেনেরিক নাম (যেমন Paracetamol)
  generic_bn VARCHAR(200) NULL,
  company VARCHAR(160) NOT NULL,
  form ENUM('tablet','capsule','syrup','suspension','injection','cream','drops','inhaler','saline','device','other') NOT NULL DEFAULT 'tablet',
  strength VARCHAR(60) NULL,               -- যেমন 500 mg
  pack VARCHAR(80) NOT NULL,               -- যেমন "১ পাতা (১০টি)", "১০০ ml বোতল"
  pack_en VARCHAR(80) NULL,
  category ENUM('fever_pain','gastric','cold_allergy','diabetes','heart_bp','vitamins','mother_baby','skin','antibiotic','first_aid','devices','other') NOT NULL DEFAULT 'other',
  price DECIMAL(10,2) NOT NULL,            -- আমাদের বিক্রির দাম (এক প্যাক)
  mrp DECIMAL(10,2) NULL,                  -- গায়ে লেখা দাম (থাকলে)
  rx_required BOOLEAN NOT NULL DEFAULT FALSE,
  description TEXT NULL, description_bn TEXT NULL,      -- কী কাজে লাগে
  usage_info TEXT NULL, usage_info_bn TEXT NULL,        -- কীভাবে খাবেন (সাধারণ নির্দেশনা)
  warnings TEXT NULL, warnings_bn TEXT NULL,            -- সাবধানতা ও পার্শ্বপ্রতিক্রিয়া
  photo MEDIUMBLOB NULL,
  photo_mime VARCHAR(30) NULL,
  in_stock BOOLEAN NOT NULL DEFAULT TRUE,
  published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_medicines_list (published, category, name),
  INDEX idx_medicines_generic (generic)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS medicine_orders (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NULL,
  contact_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  district VARCHAR(60) NOT NULL,
  address VARCHAR(300) NOT NULL,
  note VARCHAR(500) NULL,
  items_total DECIMAL(10,2) NOT NULL,      -- ডেলিভারি চার্জ ছাড়া
  rx_needed BOOLEAN NOT NULL DEFAULT FALSE,
  prescription MEDIUMBLOB NULL,            -- শুধু টিম দেখবে (অ্যাডমিন প্যানেল)
  prescription_mime VARCHAR(30) NULL,
  status ENUM('new','confirmed','on_the_way','delivered','cancelled') NOT NULL DEFAULT 'new',
  admin_note VARCHAR(300) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_medicine_orders_status (status, created_at),
  INDEX idx_medicine_orders_phone (phone, created_at),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS medicine_order_items (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id INT UNSIGNED NOT NULL,
  medicine_id INT UNSIGNED NULL,
  name VARCHAR(200) NOT NULL,              -- অর্ডারের সময়ের নাম ও দাম
  unit_price DECIMAL(10,2) NOT NULL,
  qty SMALLINT UNSIGNED NOT NULL,
  line_total DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES medicine_orders(id) ON DELETE CASCADE,
  FOREIGN KEY (medicine_id) REFERENCES medicines(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
