-- দূঃখির মেডিকেল ক্যাম্প (অ্যাডমিন প্যানেল থেকে যোগ হবে): তালিকা তারিখের ক্রমে, ম্যাপে অবস্থান, প্রতিটির বিস্তারিত পাতা।
-- সময়গুলো বাংলাদেশের সময়ে (Asia/Dhaka) রাখা হয়। lat/lng থাকলে ম্যাপে দেখায়।
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS medical_camps (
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
