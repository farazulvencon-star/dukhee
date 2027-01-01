-- সিরিয়াল, ল্যাব টেস্ট, মা ও শিশু, ফিজিওথেরাপি, মেডিকেল ক্যাম্প — সবার অনুরোধ এক টেবিলে (service দিয়ে আলাদা)।
-- choice/timing-এর মান src/lib/serviceConfig.ts-এ যাচাই হয়। দূঃখি টিম ফোন করে ব্যবস্থা করে; টাকা নেওয়া হয় না।
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS service_requests (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  service ENUM('serial','lab','mother_child','physio','camp') NOT NULL,
  choice VARCHAR(30) NOT NULL,             -- যেমন সিরিয়ালে 'medicine', ল্যাবে 'blood'
  timing VARCHAR(20) NOT NULL,             -- today / tomorrow / week, ক্যাম্পে month / next_month / flexible
  district VARCHAR(60) NOT NULL,
  place VARCHAR(200) NOT NULL,             -- ঠিকানা / ডাক্তার-হাসপাতাল / ক্যাম্পের জায়গা
  info VARCHAR(60) NOT NULL,               -- রোগীর বয়স, ক্যাম্পে আনুমানিক মানুষ
  note VARCHAR(500) NOT NULL,
  contact_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  status ENUM('new','calling','arranged','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_service_requests_status (service, status, created_at),
  INDEX idx_service_requests_phone (phone, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
