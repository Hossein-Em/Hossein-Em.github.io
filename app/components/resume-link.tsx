"use client";

import { useState, type MouseEvent } from "react";

const filename = "Hossein_Emami_Resume.pdf";
const pdfPath = "/" + filename;

export function ResumeLink() {
  const [status, setStatus] = useState<"ready" | "loading" | "error">("ready");

  async function download(event: MouseEvent<HTMLAnchorElement>) {
    if (window.location.protocol !== "http:" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    // Download the original bytes locally even when a download manager intercepts HTTP PDF responses.
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    try {
      const response = await fetch("/resume-file.json");
      if (!response.ok) throw new Error("Resume request failed");
      const { pdf } = await response.json();
      const bytes = Uint8Array.from(atob(pdf), (character) => character.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }

  return (
    <a className="pill" href={pdfPath} download onClick={download} aria-busy={status === "loading"}>
      <span className="lbl" aria-live="polite">{status === "error" ? "Retry resume" : "Resume"}</span>
    </a>
  );
}
