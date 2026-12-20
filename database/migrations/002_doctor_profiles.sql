-- 002: ডাক্তার প্রোফাইলের পুরো তথ্য + "দূঃখি টিমের মাধ্যমে যোগাযোগ" অনুরোধ।
-- রোগী ডাক্তারের নম্বর পান না; অনুরোধ doctor_requests-এ জমা হয়, টিম ফোন করে।
SET NAMES utf8mb4;

ALTER TABLE doctors
  ADD COLUMN name_bn VARCHAR(120) NULL,
  ADD COLUMN gender ENUM('male','female') NULL,
  ADD COLUMN photo VARCHAR(255) NULL,
  ADD COLUMN designation VARCHAR(160) NULL,
  ADD COLUMN experience_years TINYINT UNSIGNED NULL,
  ADD COLUMN hospital_id INT UNSIGNED NULL,
  ADD COLUMN chamber VARCHAR(255) NULL,
  ADD COLUMN area VARCHAR(80) NULL,
  ADD COLUMN visiting_hours VARCHAR(160) NULL,
  ADD COLUMN about TEXT NULL,
  ADD COLUMN about_bn TEXT NULL,
  ADD COLUMN conditions VARCHAR(500) NULL,
  ADD COLUMN published BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  ADD INDEX idx_doctors_published (published, district),
  ADD CONSTRAINT fk_doctors_hospital FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE SET NULL;

CREATE TABLE IF NOT EXISTS doctor_requests (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  doctor_id INT UNSIGNED NULL,
  patient_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  district VARCHAR(60) NULL,
  problem VARCHAR(500) NULL,
  preferred_time VARCHAR(40) NULL,
  status ENUM('new','called','booked','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_requests_status (status, created_at),
  INDEX idx_requests_phone (phone, created_at),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
