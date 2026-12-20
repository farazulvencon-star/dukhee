-- 005: হাসপাতাল/ডায়াগনস্টিক/ক্লিনিকের পুরো প্রোফাইল, খরচের তালিকা, আর "দূঃখির মাধ্যমে যোগাযোগ"।
-- হাসপাতালের ফোন নম্বর (hospitals.phone) কখনো পাবলিক পাতায় দেখানো হয় না — রোগী আমাদের টিমের কাছে অনুরোধ পাঠান।
-- services = সেবার key, কমা দিয়ে (যেমন "emergency,icu,lab,ultrasound") — তালিকা src/lib/hospitals.ts-এ।
SET NAMES utf8mb4;

ALTER TABLE hospitals
  ADD COLUMN name_bn VARCHAR(160) NULL,
  ADD COLUMN area VARCHAR(80) NULL,
  ADD COLUMN photo VARCHAR(255) NULL,
  ADD COLUMN about TEXT NULL,
  ADD COLUMN about_bn TEXT NULL,
  ADD COLUMN open_hours VARCHAR(160) NULL,
  ADD COLUMN beds SMALLINT UNSIGNED NULL,
  ADD COLUMN emergency_24h BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN services VARCHAR(500) NULL,
  ADD COLUMN published BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  ADD INDEX idx_hospitals_published (published, district, type);

-- আনুমানিক খরচ (টেস্ট, বেড, অপারেশন…) — স্বচ্ছ খরচ দেখানোর জন্য
CREATE TABLE IF NOT EXISTS hospital_prices (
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

-- হাসপাতালের জন্য যোগাযোগের অনুরোধও একই সারিতে (টিম একই জায়গায় দেখবে)
ALTER TABLE doctor_requests
  ADD COLUMN hospital_id INT UNSIGNED NULL AFTER doctor_id,
  ADD CONSTRAINT fk_requests_hospital FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE SET NULL;

ALTER TABLE reviews
  ADD INDEX idx_reviews_hospital_status (hospital_id, status);
