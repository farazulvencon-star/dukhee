-- 006: রক্তদাতা নেটওয়ার্ক।
-- রক্তদাতার ফোন নম্বর কখনো পাবলিক নয় (users.phone; show_phone ব্যবহার হয় না) — রক্ত লাগলে
-- blood_requests-এ অনুরোধ আসে, দূঃখি টিম রক্তদাতাকে ফোন করে রাজি হলে যোগাযোগ করিয়ে দেয়।
-- শেষ রক্তদানের ৯০ দিন (৩ মাস) পার হলে "এখন দিতে পারবেন" দেখায় (ইউজারের নিয়ম)।
SET NAMES utf8mb4;

ALTER TABLE blood_donors
  ADD COLUMN area VARCHAR(80) NULL AFTER district,
  ADD COLUMN gender ENUM('male','female') NULL,
  ADD COLUMN status ENUM('active','paused') NOT NULL DEFAULT 'active',
  ADD COLUMN verified BOOLEAN NOT NULL DEFAULT FALSE, -- টিম ফোন করে নিশ্চিত হয়েছে
  ADD COLUMN created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  ADD COLUMN updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD INDEX idx_donors_status (status, blood_group, district);

CREATE TABLE IF NOT EXISTS blood_requests (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  donor_user_id INT UNSIGNED NULL,           -- তালিকার নির্দিষ্ট রক্তদাতাকে বেছে নিলে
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
