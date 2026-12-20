-- 003: রোগী নিজে রিভিউ লিখতে পারবেন (লগইন এখনো নেই, তাই নাম + মোবাইল নম্বর দিয়ে)।
-- প্রতিটি রিভিউ 'pending' থাকে; দূঃখি টিম দেখে 'approved' করলে তবেই দেখা যায়।
-- নম্বরটি কখনো দেখানো হয় না — শুধু যাচাই ও একই নম্বরের বারবার রিভিউ আটকাতে।
-- visited_via_dukhee = এই নম্বর দিয়ে এই ডাক্তারের জন্য দূঃখির মাধ্যমে সিরিয়াল হয়েছিল (booked/closed)।
SET NAMES utf8mb4;

ALTER TABLE reviews
  MODIFY user_id INT UNSIGNED NULL,
  ADD COLUMN reviewer_name VARCHAR(120) NULL AFTER user_id,
  ADD COLUMN reviewer_phone VARCHAR(20) NULL AFTER reviewer_name,
  ADD COLUMN visited_via_dukhee BOOLEAN NOT NULL DEFAULT FALSE AFTER comment,
  ADD INDEX idx_reviews_doctor_status (doctor_id, status),
  ADD INDEX idx_reviews_phone (reviewer_phone, created_at);
