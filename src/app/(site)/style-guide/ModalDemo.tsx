"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import Button from "@/components/Button";

export default function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Please confirm"
        footer={<>
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => setOpen(false)}>OK</Button>
        </>}
      >
        <p className="text-muted">This is an example modal. Press Esc or click outside to close it.</p>
      </Modal>
    </>
  );
}
