import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "alsharma.theme.v1";
const EVENT_NAME = "alsharma-theme-change";

function syncThemeColorMeta(theme) {
  if (typeof document === "undefined") return;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "light" ? "#eceef2" : "#07080a");
  }
}

export function getStoredTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Storage blocked; fall back to default dark.
  }
  return "dark";
}

export function applyTheme(theme) {
  const normalized = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", normalized);
  syncThemeColorMeta(normalized);
  try {
    window.localStorage.setItem(STORAGE_KEY, normalized);
  } catch {
    // Ignore storage quota/privacy mode errors.
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: normalized }));
  return normalized;
}

export function initTheme() {
  const initial = getStoredTheme();
  document.documentElement.setAttribute("data-theme", initial);
  syncThemeColorMeta(initial);
  return initial;
}

export function useTheme() {
  const [theme, setThemeState] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.getAttribute("data-theme") || getStoredTheme()
      : "dark"
  );

  useEffect(() => {
    const onThemeChange = (e) => {
      if (e?.detail) setThemeState(e.detail);
    };
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && (e.newValue === "light" || e.newValue === "dark")) {
        const current = getStoredTheme();
        document.documentElement.setAttribute("data-theme", current);
        syncThemeColorMeta(current);
        setThemeState(current);
      }
    };
    window.addEventListener(EVENT_NAME, onThemeChange);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(EVENT_NAME, onThemeChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    setThemeState(applyTheme(next));
  }, []);

  return { theme, toggleTheme };
}
