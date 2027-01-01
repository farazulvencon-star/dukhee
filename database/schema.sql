SET NAMES utf8mb4;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL UNIQUE,
  email VARCHAR(160) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('patient','doctor','hospital','nurse','admin') NOT NULL DEFAULT 'patient',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE hospitals (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  type ENUM('hospital','diagnostic','clinic') NOT NULL,
  district VARCHAR(60) NOT NULL,
  address VARCHAR(255),
  phone VARCHAR(20),
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  -- 005_hospital_profiles (phone কখনো পাবলিক নয়)
  name_bn VARCHAR(160) NULL,
  area VARCHAR(80) NULL,
  photo VARCHAR(255) NULL,
  about TEXT NULL,
  about_bn TEXT NULL,
  open_hours VARCHAR(160) NULL,
  beds SMALLINT UNSIGNED NULL,
  emergency_24h BOOLEAN NOT NULL DEFAULT FALSE,
  services VARCHAR(500) NULL, -- সেবার key, কমা দিয়ে (src/lib/hospitals.ts)
  published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX (district, type),
  INDEX idx_hospitals_published (published, district, type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 005: আনুমানিক খরচ
CREATE TABLE hospital_prices (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  hospital_id INT UNSIGNED NOT NULL,
  item VARCHAR(160) NOT NULL,
  item_bn VARCHAR(160) NULL,
  price DECIMAL(10,2) NOT NULL,
  note VARCHAR(160) NULL,
  sort_order SMALLINT NOT NULL DEFAULT 0,
  INDEX idx_prices_hospital (hospital_id, sort_order),
  FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE doctors (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED UNIQUE,
  name VARCHAR(120) NOT NULL,
  specialty VARCHAR(100) NOT NULL,
  degrees VARCHAR(255),
  bmdc_no VARCHAR(30) UNIQUE,
  district VARCHAR(60) NOT NULL,
  fee DECIMAL(8,2),
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  -- 002_doctor_profiles
  name_bn VARCHAR(120) NULL,
  gender ENUM('male','female') NULL,
  photo VARCHAR(255) NULL,
  designation VARCHAR(160) NULL,
  experience_years TINYINT UNSIGNED NULL,
  hospital_id INT UNSIGNED NULL,
  chamber VARCHAR(255) NULL,
  area VARCHAR(80) NULL,
  visiting_hours VARCHAR(160) NULL,
  about TEXT NULL,
  about_bn TEXT NULL,
  conditions VARCHAR(500) NULL, -- বাড়তি রোগের নাম (স্মার্ট সার্চের জন্য)
  published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX (specialty, district),
  INDEX idx_doctors_published (published, district),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_doctors_hospital FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 002: রোগী ডাক্তারের সাথে সরাসরি যোগাযোগ করেন না — অনুরোধ এখানে জমা হয়, দূঃখি টিম ফোন করে
CREATE TABLE doctor_requests (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  doctor_id INT UNSIGNED NULL,
  hospital_id INT UNSIGNED NULL, -- 005
  patient_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  district VARCHAR(60) NULL,
  problem VARCHAR(500) NULL,
  preferred_time VARCHAR(40) NULL,
  status ENUM('new','called','booked','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_requests_status (status, created_at),
  INDEX idx_requests_phone (phone, created_at),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE SET NULL,
  CONSTRAINT fk_requests_hospital FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE reviews (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NULL,                 -- 003: লগইন ছাড়া রিভিউয়ে NULL
  reviewer_name VARCHAR(120) NULL,           -- 003
  reviewer_phone VARCHAR(20) NULL,           -- 003: কখনো দেখানো হয় না
  doctor_id INT UNSIGNED,
  hospital_id INT UNSIGNED,
  rating TINYINT UNSIGNED NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  visited_via_dukhee BOOLEAN NOT NULL DEFAULT FALSE, -- 003
  status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE,
  FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE,
  INDEX idx_reviews_doctor_status (doctor_id, status),
  INDEX idx_reviews_hospital_status (hospital_id, status), -- 005
  INDEX idx_reviews_phone (reviewer_phone, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE appointments (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  doctor_id INT UNSIGNED NOT NULL,
  visit_date DATE NOT NULL,
  serial_no SMALLINT UNSIGNED NOT NULL,
  status ENUM('booked','visited','cancelled') NOT NULL DEFAULT 'booked',
  UNIQUE (doctor_id, visit_date, serial_no),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE blood_donors (
  user_id INT UNSIGNED PRIMARY KEY,
  blood_group ENUM('A+','A-','B+','B-','AB+','AB-','O+','O-') NOT NULL,
  district VARCHAR(60) NOT NULL,
  area VARCHAR(80) NULL, -- 006
  last_donated DATE,
  show_phone BOOLEAN NOT NULL DEFAULT FALSE, -- ব্যবহার হয় না: নম্বর কখনো পাবলিক নয়
  gender ENUM('male','female') NULL, -- 006
  status ENUM('active','paused') NOT NULL DEFAULT 'active', -- 006
  verified BOOLEAN NOT NULL DEFAULT FALSE, -- 006
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP, -- 006
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- 006
  INDEX (blood_group, district),
  INDEX idx_donors_status (status, blood_group, district),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 006: রক্তের অনুরোধ — দূঃখি টিম রক্তদাতাকে ফোন করে ব্যবস্থা করে
CREATE TABLE blood_requests (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  donor_user_id INT UNSIGNED NULL,
  blood_group ENUM('A+','A-','B+','B-','AB+','AB-','O+','O-') NOT NULL,
  district VARCHAR(60) NULL,
  hospital VARCHAR(160) NULL,
  units TINYINT UNSIGNED NOT NULL DEFAULT 1,
  needed ENUM('now','today','tomorrow','week') NOT NULL DEFAULT 'today',
  note VARCHAR(500) NULL,
  contact_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  status ENUM('new','calling','arranged','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_blood_requests_status (status, created_at),
  INDEX idx_blood_requests_phone (phone, created_at),
  FOREIGN KEY (donor_user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE health_cards (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL UNIQUE,
  card_no VARCHAR(20) NOT NULL UNIQUE,
  status ENUM('pending','active','expired') NOT NULL DEFAULT 'pending',
  expires_at DATE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===== 004: লগইন সেশন ও রিভিউয়ের প্রমাণ (বিস্তারিত: migrations/004_auth_and_review_proofs.sql) =====
CREATE TABLE sessions (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,      -- HMAC-SHA256(AUTH_SECRET, কুকির টোকেন)
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE login_attempts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  phone VARCHAR(20) NOT NULL,
  ok BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE review_proofs (                -- প্রকাশ্য নয়, শুধু অ্যাডমিন
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  review_id INT UNSIGNED NOT NULL,
  kind ENUM('image','video') NOT NULL,
  mime VARCHAR(60) NOT NULL,
  file_name VARCHAR(200) NULL,
  size_bytes INT UNSIGNED NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE review_proof_chunks (          -- ফাইলের ৫১২KB টুকরো
  proof_id INT UNSIGNED NOT NULL,
  seq SMALLINT UNSIGNED NOT NULL,
  data MEDIUMBLOB NOT NULL,
  PRIMARY KEY (proof_id, seq),
  FOREIGN KEY (proof_id) REFERENCES review_proofs(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 007: অ্যাম্বুলেন্স অনুরোধ (টিম ফোন করে অ্যাম্বুলেন্স খুঁজে দেয়)
CREATE TABLE ambulance_requests (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  kind ENUM('regular','ac','icu','unsure') NOT NULL DEFAULT 'unsure',
  needed ENUM('now','today','later') NOT NULL DEFAULT 'now',
  district VARCHAR(60) NULL,
  pickup VARCHAR(160) NOT NULL,
  destination VARCHAR(160) NULL,
  note VARCHAR(500) NULL,
  contact_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  status ENUM('new','calling','arranged','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_amb_requests_status (status, created_at),
  INDEX idx_amb_requests_phone (phone, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 008: নার্স ও হোম কেয়ার অনুরোধ
CREATE TABLE nurse_requests (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  service ENUM('elderly','postop','injection','bedridden','mother_baby','attendant') NOT NULL,
  duration ENUM('hours','12h','24h','long') NOT NULL,
  start_when ENUM('today','tomorrow','week') NOT NULL,
  carer_gender ENUM('female','male','any') NOT NULL DEFAULT 'any',
  district VARCHAR(60) NOT NULL,
  address VARCHAR(200) NOT NULL,
  patient_age VARCHAR(20) NOT NULL,
  patient_condition VARCHAR(500) NOT NULL,
  contact_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  status ENUM('new','calling','arranged','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_nurse_requests_status (status, created_at),
  INDEX idx_nurse_requests_phone (phone, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 009: হাসপাতাল/ক্লিনিকের জন্য নার্সের অনুরোধ
CREATE TABLE hospital_nurse_requests (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  org_name VARCHAR(160) NOT NULL,            -- হাসপাতাল / ক্লিনিকের নাম
  district VARCHAR(60) NOT NULL,
  ward ENUM('general','icu','ot','emergency','night','other') NOT NULL,
  nurses TINYINT UNSIGNED NOT NULL,          -- কতজন
  term ENUM('days','monthly','regular') NOT NULL,
  contact_name VARCHAR(120) NOT NULL,
  designation VARCHAR(80) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  note VARCHAR(500) NOT NULL,
  status ENUM('new','calling','arranged','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_hn_requests_status (status, created_at),
  INDEX idx_hn_requests_phone (phone, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 010: হাসপাতাল সঙ্গীর অনুরোধ
CREATE TABLE companion_requests (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  help ENUM('full_day','doctor','tests','admitted') NOT NULL,
  visit_day ENUM('today','tomorrow','week') NOT NULL,
  time_slot ENUM('morning','afternoon','any') NOT NULL DEFAULT 'any',
  district VARCHAR(60) NOT NULL,
  hospital VARCHAR(160) NOT NULL,
  patient_age VARCHAR(20) NOT NULL,
  needs VARCHAR(500) NOT NULL,              -- রোগীর অবস্থা / কী সাহায্য লাগবে
  contact_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  status ENUM('new','calling','arranged','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_companion_requests_status (status, created_at),
  INDEX idx_companion_requests_phone (phone, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 011: হেলথ কার্ডের আবেদন
CREATE TABLE health_card_applications (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  for_whom ENUM('self','parent','family') NOT NULL,
  reason ENUM('low_income','elderly','disability','long_illness','other') NOT NULL,
  family_size TINYINT UNSIGNED NOT NULL,
  income ENUM('lt5k','5to10k','10to20k','gt20k') NOT NULL,
  occupation VARCHAR(120) NOT NULL,
  holder_name VARCHAR(120) NOT NULL,
  holder_age VARCHAR(20) NOT NULL,
  district VARCHAR(60) NOT NULL,
  address VARCHAR(200) NOT NULL,
  contact_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  status ENUM('new','calling','verified','rejected','issued') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_hc_apps_status (status, created_at),
  INDEX idx_hc_apps_phone (phone, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 012: স্বাস্থ্য পরামর্শ (ব্লগ)
CREATE TABLE articles (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(160) NOT NULL UNIQUE,
  category ENUM('general','mother_child','elderly','nutrition','diseases','first_aid','mental') NOT NULL DEFAULT 'general',
  title_bn VARCHAR(200) NOT NULL,
  title_en VARCHAR(200) NULL,
  summary_bn VARCHAR(400) NOT NULL,
  summary_en VARCHAR(400) NULL,
  body_bn MEDIUMTEXT NOT NULL,
  body_en MEDIUMTEXT NULL,
  author_name VARCHAR(120) NOT NULL,
  author_id INT UNSIGNED NULL,              -- 013: যে ইউজার লিখেছেন
  reviewed_by VARCHAR(160) NULL,           -- যে ডাক্তার লেখাটা দেখে দিয়েছেন (থাকলে)
  status ENUM('draft','pending','published','rejected') NOT NULL DEFAULT 'draft',   -- 013: pending/rejected
  published_at DATETIME NULL,
  created_by INT UNSIGNED NULL,
  admin_note VARCHAR(300) NULL,             -- 013: বাতিলের কারণ ইত্যাদি
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_articles_pub (status, published_at),
  INDEX idx_articles_cat (category, status, published_at),
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 013: লেখক, রেটিং, মন্তব্য
CREATE TABLE author_profiles (
  user_id INT UNSIGNED PRIMARY KEY,
  display_name VARCHAR(120) NOT NULL,
  identity VARCHAR(160) NOT NULL,           -- পরিচয়: যেমন "নার্স, রংপুর মেডিকেল"
  bio VARCHAR(500) NULL,
  photo MEDIUMBLOB NULL,                    -- ছোট করা ছবি (ব্রাউজারেই ৪০০px JPEG), সর্বোচ্চ ~১MB
  photo_mime VARCHAR(30) NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE article_ratings (
  article_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  rating TINYINT UNSIGNED NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (article_id, user_id),
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE article_comments (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  article_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  body VARCHAR(1000) NOT NULL,
  status ENUM('visible','hidden') NOT NULL DEFAULT 'visible',   -- অ্যাডমিন লুকাতে পারবে
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_article_comments (article_id, status, created_at),
  INDEX idx_article_comments_user (user_id, created_at),
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 014: সিরিয়াল/ল্যাব/মা ও শিশু/ফিজিও/ক্যাম্পের অনুরোধ
CREATE TABLE service_requests (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  service ENUM('serial','lab','mother_child','physio','camp','consult','medicine') NOT NULL, -- 015: consult, medicine
  doctor_id INT UNSIGNED NULL, -- 016: সিরিয়ালে বাছাই করা ডাক্তার (FK doctors, ON DELETE SET NULL)
  choice VARCHAR(30) NOT NULL,             -- যেমন সিরিয়ালে 'medicine', ল্যাবে 'blood'
  timing VARCHAR(20) NOT NULL,             -- today / tomorrow / week, ক্যাম্পে month / next_month / flexible
  district VARCHAR(60) NOT NULL,
  place VARCHAR(200) NOT NULL,             -- ঠিকানা / ডাক্তার-হাসপাতাল / ক্যাম্পের জায়গা
  info VARCHAR(60) NOT NULL,               -- রোগীর বয়স, ক্যাম্পে আনুমানিক মানুষ
  note VARCHAR(500) NOT NULL,
  contact_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  status ENUM('new','calling','arranged','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_service_requests_status (service, status, created_at),
  INDEX idx_service_requests_phone (phone, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 017: ওষুধের দোকান
CREATE TABLE medicines (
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

CREATE TABLE medicine_orders (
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

CREATE TABLE medicine_order_items (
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

-- 018: মেডিকেল ক্যাম্প
CREATE TABLE medical_camps (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  title VARCHAR(200) NOT NULL,             -- বাংলা শিরোনাম
  title_en VARCHAR(200) NULL,
  camp_type ENUM('general','eye','dental','diabetes','mother_child','other') NOT NULL DEFAULT 'general',
  district VARCHAR(60) NOT NULL,
  area VARCHAR(100) NULL,                  -- উপজেলা / এলাকা
  venue VARCHAR(200) NOT NULL,             -- যেমন "ঘাটাইল হাই স্কুল মাঠ"
  venue_en VARCHAR(200) NULL,
  address VARCHAR(300) NULL,
  lat DECIMAL(9,6) NULL,
  lng DECIMAL(9,6) NULL,
  starts_at DATETIME NOT NULL,             -- বাংলাদেশের সময়
  ends_at DATETIME NOT NULL,
  organizer VARCHAR(200) NULL,             -- সহযোগী আয়োজক (যেমন ইউনিয়ন পরিষদ)
  organizer_en VARCHAR(200) NULL,
  services TEXT NULL,                      -- এক লাইনে একটা সেবা
  services_en TEXT NULL,
  doctors TEXT NULL,                       -- যে ডাক্তাররা থাকবেন (তাঁদের সম্মতিসহ), এক লাইনে একজন
  doctors_en TEXT NULL,
  bring TEXT NULL,                         -- সাথে যা আনবেন, এক লাইনে একটা
  bring_en TEXT NULL,
  description TEXT NULL,
  description_en TEXT NULL,
  result_note VARCHAR(300) NULL,           -- শেষ হলে: কী হয়েছে (সত্যি সংখ্যা থাকলে তবেই)
  result_note_en VARCHAR(300) NULL,
  status ENUM('draft','published','cancelled') NOT NULL DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_camps_list (status, starts_at),
  INDEX idx_camps_district (district, starts_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
