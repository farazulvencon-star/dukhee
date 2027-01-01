-- অ্যাম্বুলেন্স লাগবে — অনুরোধ এখানে জমা হয়; দূঃখি টিম ফোন করে কাছের অ্যাম্বুলেন্স খুঁজে দেয়।
-- (এখনো কোনো সেবাদাতার তালিকা নেই; টাকা-পয়সা এখানে নেওয়া হয় না)
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS ambulance_requests (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  kind ENUM('regular','ac','icu','unsure') NOT NULL DEFAULT 'unsure',
  needed ENUM('now','today','later') NOT NULL DEFAULT 'now',
  district VARCHAR(60) NULL,
  pickup VARCHAR(160) NOT NULL,              -- রোগী কোথায় আছেন
  destination VARCHAR(160) NULL,             -- কোন হাসপাতালে যাবেন
  note VARCHAR(500) NULL,
  contact_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  status ENUM('new','calling','arranged','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_amb_requests_status (status, created_at),
  INDEX idx_amb_requests_phone (phone, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
