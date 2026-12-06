"use client";

import { useEffect, useState } from "react";

/**
 * Dark-mode toggle. The theme itself is decided before first paint by the
 * inline script in layout.tsx (localStorage "kinetics-theme", falling back
 * to prefers-color-scheme) and lives as a `.dark` class on <html>; this
 * button just flips that class and persists the choice. Text label, per
 * DESIGN.md — no emoji/sun-moon icons.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("kinetics-theme", next ? "dark" : "light");
    } catch {
      /* private mode etc. — the class still flips for this session */
    }
    setDark(next);
  };

  return (
    <button type="button" onClick={toggle} className={className} aria-pressed={dark}>
      {dark ? "আলো মোড" : "অন্ধকার মোড"}
    </button>
  );
}
