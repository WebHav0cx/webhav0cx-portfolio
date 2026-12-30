"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Copy unavailable. Use the email link.");
    }
  }
  return (
    <div className="copy-control">
      <button
        type="button"
        className="copy-button"
        aria-label="Copy email address"
        title={message || "Copy email address"}
        onClick={copy}
      >
        {message === "Email copied" ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span role="status" className="sr-only">
        {message}
      </span>
    </div>
  );
}
