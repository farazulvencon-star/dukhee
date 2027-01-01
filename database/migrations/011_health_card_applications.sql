-- দূঃখি হেলথ কার্ডের আবেদন — লগইন ছাড়াই আবেদন; দূঃখি টিম ফোন করে যাচাই করে।
-- যাচাইয়ের পর আসল কার্ড health_cards টেবিলে যাবে (অ্যাডমিন প্যানেল থেকে, পরে)।
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS health_card_applications (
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
