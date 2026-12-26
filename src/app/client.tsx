"use client";

import { useEffect, useState } from "react";
import { countClicks } from "../analytics";

const barColor = { light: "#faf6f0", dark: "#131110" } as const;

/** Keep the phone's browser bar on the theme picked with the toggle. */
function paintBrowserBar() {
  const theme = document.documentElement.dataset.theme;
  if (theme !== "light" && theme !== "dark") return;
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => (meta.content = barColor[theme]));
}

export function ThemeToggle() {
  useEffect(paintBrowserBar, []);

  const toggle = () => {
    const root = document.documentElement;
    const current =
      root.dataset.theme ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    paintBrowserBar();
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label="Toggle colour theme"
    >
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <circle
          cx="8"
          cy="8"
          r="6.25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
      </svg>
    </button>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <button
      type="button"
      className="copy"
      onClick={copy}
      {...countClicks("Copy email")}
    >
      {copied ? "Copied" : "Copy address"}
    </button>
  );
}
