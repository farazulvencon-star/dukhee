-- হাসপাতাল সঙ্গী — অনুরোধ এখানে জমা হয়; দূঃখি টিম ফোন করে সঙ্গী ঠিক করে দেয়।
-- সঙ্গী চিকিৎসা দেন না; টাকা এখানে নেওয়া হয় না।
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS companion_requests (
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
