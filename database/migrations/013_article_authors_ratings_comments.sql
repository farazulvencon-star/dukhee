-- স্বাস্থ্য পরামর্শে সবাই লিখতে পারবে (লগইন করে): লেখা 'pending' থাকে, অ্যাডমিন অনুমোদন দিলে 'published'।
-- লেখকের পরিচয় (নাম, ছবি, পরিচয়) author_profiles-এ; লেখায় রেটিং (১-৫) আর মন্তব্য — দুটোতেই লগইন লাগে।
SET NAMES utf8mb4;

ALTER TABLE articles
  MODIFY status ENUM('draft','pending','published','rejected') NOT NULL DEFAULT 'draft',
  ADD COLUMN author_id INT UNSIGNED NULL AFTER author_name,
  ADD COLUMN admin_note VARCHAR(300) NULL,
  ADD INDEX idx_articles_author (author_id, created_at),
  ADD CONSTRAINT fk_articles_author FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL;

CREATE TABLE IF NOT EXISTS author_profiles (
  user_id INT UNSIGNED PRIMARY KEY,
  display_name VARCHAR(120) NOT NULL,
  identity VARCHAR(160) NOT NULL,           -- পরিচয়: যেমন "নার্স, রংপুর মেডিকেল"
  bio VARCHAR(500) NULL,
  photo MEDIUMBLOB NULL,                    -- ছোট করা ছবি (ব্রাউজারেই ৪০০px JPEG), সর্বোচ্চ ~১MB
  photo_mime VARCHAR(30) NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS article_ratings (
  article_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  rating TINYINT UNSIGNED NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (article_id, user_id),
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS article_comments (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  article_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  body VARCHAR(1000) NOT NULL,
  status ENUM('visible','hidden') NOT NULL DEFAULT 'visible',   -- অ্যাডমিন লুকাতে পারবে
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_article_comments (article_id, status, created_at),
  INDEX idx_article_comments_user (user_id, created_at),
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
