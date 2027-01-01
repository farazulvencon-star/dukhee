-- হাসপাতাল/ক্লিনিকের জন্য নার্স — প্রতিষ্ঠানের অনুরোধ এখানে জমা হয়; দূঃখি টিম যোগাযোগ করে নার্স খুঁজে দেয়।
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS hospital_nurse_requests (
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
