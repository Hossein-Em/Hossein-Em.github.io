"use client";

export function ThemeButton() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // The selected theme still applies when storage is unavailable.
    }
  }

  return (
    <button type="button" className="iconbtn" aria-label="Toggle dark mode" onClick={toggle}>
      <svg className="theme-moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.2A7.3 7.3 0 1 1 9.8 4 5.8 5.8 0 0 0 20 14.2Z" />
      </svg>
      <svg className="theme-sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3V4.6M12 19.4V21M3 12H4.6M19.4 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M18.4 5.6l-1.1 1.1M6.7 17.3l-1.1 1.1" />
      </svg>
    </button>
  );
}
