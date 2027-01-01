-- স্বাস্থ্য পরামর্শ (ব্লগ) — লেখা অ্যাডমিন প্যানেল থেকে আসবে; পাবলিক পাতায় শুধু status='published'।
-- body = সাধারণ লেখা: ফাঁকা লাইনে অনুচ্ছেদ, "## " শিরোনাম, "- " তালিকা, **মোটা**। HTML নয় (নিরাপত্তা)।
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS articles (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(160) NOT NULL UNIQUE,
  category ENUM('general','mother_child','elderly','nutrition','diseases','first_aid','mental') NOT NULL DEFAULT 'general',
  title_bn VARCHAR(200) NOT NULL,
  title_en VARCHAR(200) NULL,
  summary_bn VARCHAR(400) NOT NULL,
  summary_en VARCHAR(400) NULL,
  body_bn MEDIUMTEXT NOT NULL,
  body_en MEDIUMTEXT NULL,
  author_name VARCHAR(120) NOT NULL,
  reviewed_by VARCHAR(160) NULL,           -- যে ডাক্তার লেখাটা দেখে দিয়েছেন (থাকলে)
  status ENUM('draft','published') NOT NULL DEFAULT 'draft',
  published_at DATETIME NULL,
  created_by INT UNSIGNED NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_articles_pub (status, published_at),
  INDEX idx_articles_cat (category, status, published_at),
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
