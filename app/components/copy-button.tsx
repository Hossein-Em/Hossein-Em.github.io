"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

function copyWithSelection(value: string) {
  const field = document.createElement("textarea");
  field.value = value;
  field.readOnly = true;
  field.style.position = "fixed";
  field.style.opacity = "0";
  const focused = document.activeElement;
  document.body.appendChild(field);
  try {
    field.focus({ preventScroll: true });
    field.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
  }
}

export function CopyButton({ value, className, children }: {
  value: string;
  className: string;
  children: ReactNode;
}) {
  const [feedback, setFeedback] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    // Keep the selection-based copy inside the original click gesture.
    let copied = copyWithSelection(value);
    if (!copied && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch {
        copied = false;
      }
    }

    clearTimeout(timer.current);
    setFeedback(copied ? "Copied!" : "Copy failed");
    timer.current = setTimeout(() => setFeedback(""), 1500);
  }

  return (
    <button type="button" className={className + (feedback === "Copied!" ? " copied" : "")} onClick={copy}>
      <span className="lbl" aria-live="polite">{feedback || children}</span>
    </button>
  );
}
