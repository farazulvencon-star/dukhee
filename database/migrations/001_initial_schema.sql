-- 001: প্রাথমিক স্কিমা (database/schema.sql-এর মতো)।
-- IF NOT EXISTS: phpMyAdmin-এ আগে ইমপোর্ট করা থাকলে কিছুই বদলাবে না, না থাকলে টেবিল তৈরি হবে।
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL UNIQUE,
  email VARCHAR(160) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('patient','doctor','hospital','nurse','admin') NOT NULL DEFAULT 'patient',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS hospitals (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  type ENUM('hospital','diagnostic','clinic') NOT NULL,
  district VARCHAR(60) NOT NULL,
  address VARCHAR(255),
  phone VARCHAR(20),
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  INDEX (district, type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS doctors (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED UNIQUE,
  name VARCHAR(120) NOT NULL,
  specialty VARCHAR(100) NOT NULL,
  degrees VARCHAR(255),
  bmdc_no VARCHAR(30) UNIQUE,
  district VARCHAR(60) NOT NULL,
  fee DECIMAL(8,2),
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  INDEX (specialty, district),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS reviews (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  doctor_id INT UNSIGNED,
  hospital_id INT UNSIGNED,
  rating TINYINT UNSIGNED NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE,
  FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS appointments (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  doctor_id INT UNSIGNED NOT NULL,
  visit_date DATE NOT NULL,
  serial_no SMALLINT UNSIGNED NOT NULL,
  status ENUM('booked','visited','cancelled') NOT NULL DEFAULT 'booked',
  UNIQUE (doctor_id, visit_date, serial_no),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS blood_donors (
  user_id INT UNSIGNED PRIMARY KEY,
  blood_group ENUM('A+','A-','B+','B-','AB+','AB-','O+','O-') NOT NULL,
  district VARCHAR(60) NOT NULL,
  last_donated DATE,
  show_phone BOOLEAN NOT NULL DEFAULT FALSE,
  INDEX (blood_group, district),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS health_cards (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL UNIQUE,
  card_no VARCHAR(20) NOT NULL UNIQUE,
  status ENUM('pending','active','expired') NOT NULL DEFAULT 'pending',
  expires_at DATE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
