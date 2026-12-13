"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import Button from "@/components/Button";

export default function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>মোডাল খুলুন</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="নিশ্চিত করুন"
        footer={<>
          <Button variant="ghost" onClick={() => setOpen(false)}>বাতিল</Button>
          <Button onClick={() => setOpen(false)}>ঠিক আছে</Button>
        </>}
      >
        <p className="text-muted">এটি একটি উদাহরণ মোডাল। Esc চাপলে বা বাইরে ক্লিক করলে বন্ধ হয়।</p>
      </Modal>
    </>
  );
}
