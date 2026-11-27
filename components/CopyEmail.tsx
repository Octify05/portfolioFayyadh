"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import type { Content } from "@/lib/content/types";

export default function CopyEmail({ email, text }: { email: string; text: Content["contact"] }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 4000);
  };

  return (
    <div>
      <button type="button" onClick={copy} className="btn">
        {state === "copied" ? <Check aria-hidden="true" size={18} /> : <Copy aria-hidden="true" size={18} />}
        {text.copy}
      </button>
      <p className="mt-2 select-all break-all text-sm">{email}</p>
      <p role="status" className="min-h-6 text-sm text-sand">
        {state === "copied" ? text.copied : state === "failed" ? text.copyFailed : ""}
      </p>
    </div>
  );
}
