-- অনলাইন পরামর্শ আর ওষুধের অনুরোধ (ইউজার আইনি অনুমতি নিশ্চিত করেছেন, ২০২৭-০১-০১)। শুধু ENUM-এ নতুন মান যোগ — পুরনো মান সব থাকছে।
ALTER TABLE service_requests
  MODIFY service ENUM('serial','lab','mother_child','physio','camp','consult','medicine') NOT NULL;
