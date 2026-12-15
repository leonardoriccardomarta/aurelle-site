"use client";

import { useEffect, useRef, useState } from "react";
import { DEMO_STORE_PASSWORD } from "@/config/site";

type CopyPasswordButtonProps = {
  password?: string;
  variant?: "default" | "quiet" | "dark";
  className?: string;
};

export default function CopyPasswordButton({
  password = DEMO_STORE_PASSWORD,
  variant = "quiet",
  className = "",
}: CopyPasswordButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(password);
    } catch {
      const field = document.createElement("textarea");
      field.value = password;
      field.setAttribute("readonly", "");
      field.style.position = "absolute";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2400);
  }

  const baseClass =
    variant === "default"
      ? "btn cursor-pointer"
      : variant === "dark"
        ? "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[4px] border border-dark-line bg-dark-surface px-4 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-dark-foreground transition-colors hover:border-dark-foreground whitespace-nowrap"
        : "btn btn--quiet cursor-pointer";

  return (
    <>
      <button type="button" onClick={handleCopy} className={`${baseClass} ${className}`.trim()}>
        {copied ? (
          "Copied!"
        ) : (
          <span>
            Copy password: <code className="font-mono lowercase tracking-normal">{password}</code>
          </span>
        )}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `Storefront password ${password} copied to clipboard.` : ""}
      </span>
    </>
  );
}
