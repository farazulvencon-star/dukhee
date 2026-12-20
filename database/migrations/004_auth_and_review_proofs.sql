-- 004: নিজস্ব লগইন (সেশন) + রিভিউয়ের প্রমাণ (ছবি/ভিডিও)।
-- sessions: কুকিতে থাকে এলোমেলো টোকেন, ডাটাবেসে শুধু তার HMAC-SHA256 হ্যাশ।
-- review_proofs / review_proof_chunks: প্রমাণ কখনো প্রকাশ্য নয় — শুধু দূঃখি টিম (অ্যাডমিন) দেখবে।
--   ফাইল ডাটাবেসেই রাখা হয় ৫১২KB-র টুকরোয় (Hostinger-এ redeploy হলেও হারাবে না, max_allowed_packet-এও আটকায় না)।
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS sessions (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_sessions_user (user_id),
  INDEX idx_sessions_expires (expires_at),
  CONSTRAINT fk_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ভুল পাসওয়ার্ডে বারবার চেষ্টা আটকাতে
CREATE TABLE IF NOT EXISTS login_attempts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  phone VARCHAR(20) NOT NULL,
  ok BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_login_attempts (phone, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS review_proofs (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  review_id INT UNSIGNED NOT NULL,
  kind ENUM('image','video') NOT NULL,
  mime VARCHAR(60) NOT NULL,
  file_name VARCHAR(200) NULL,
  size_bytes INT UNSIGNED NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_review_proofs_review (review_id),
  CONSTRAINT fk_review_proofs_review FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS review_proof_chunks (
  proof_id INT UNSIGNED NOT NULL,
  seq SMALLINT UNSIGNED NOT NULL,
  data MEDIUMBLOB NOT NULL,
  PRIMARY KEY (proof_id, seq),
  CONSTRAINT fk_review_proof_chunks_proof FOREIGN KEY (proof_id) REFERENCES review_proofs(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
