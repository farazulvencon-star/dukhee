-- নার্স ও হোম কেয়ার — অনুরোধ এখানে জমা হয়; দূঃখি টিম ফোন করে উপযুক্ত নার্স/কেয়ারগিভার খুঁজে দেয়।
-- (এখনো কোনো নার্সের তালিকা নেই; টাকা এখানে নেওয়া হয় না)
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS nurse_requests (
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
