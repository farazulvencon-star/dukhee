-- সিরিয়ালের অনুরোধে নির্দিষ্ট ডাক্তার (সিরিয়াল পাতার "ডাক্তার খুঁজুন" থেকে বাছাই করা)। না বাছলে NULL।
ALTER TABLE service_requests
  ADD COLUMN doctor_id INT UNSIGNED NULL AFTER service,
  ADD INDEX idx_service_requests_doctor (doctor_id),
  ADD CONSTRAINT fk_service_requests_doctor FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE SET NULL;
