"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type ThemeMode = "light" | "dark" | "system";

const THEME_STORAGE_KEY = "adnan-portfolio-theme";

function getEffectiveTheme(mode: ThemeMode): "light" | "dark" {
  if (mode !== "system") return mode;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  root.classList.toggle("dark", getEffectiveTheme(mode) === "dark");
  root.classList.toggle("light", getEffectiveTheme(mode) === "light");
  root.dataset.theme = mode;
}

export function ThemeSwitcher() {
  const [mode, setMode] = useState<ThemeMode | null>(null);

  useEffect(() => {
    const savedMode = window.localStorage.getItem(THEME_STORAGE_KEY);
    const initialMode: ThemeMode = savedMode === "light" || savedMode === "system" ? savedMode : "dark";
    setMode(initialMode);
    applyTheme(initialMode);
  }, []);

  useEffect(() => {
    if (mode !== "system") return;
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => applyTheme("system");
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, [mode]);

  const activeMode = mode ?? "dark";
  const effectiveTheme = getEffectiveTheme(activeMode);
  const ActiveIcon = effectiveTheme === "dark" ? Sun : Moon;

  function toggleTheme() {
    const nextMode = effectiveTheme === "dark" ? "light" : "dark";
    window.localStorage.setItem(THEME_STORAGE_KEY, nextMode);
    setMode(nextMode);
    applyTheme(nextMode);
  }

  return (
    <button
      type="button"
      aria-label={`Switch to ${effectiveTheme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${effectiveTheme === "dark" ? "light" : "dark"} theme`}
      onClick={toggleTheme}
      className="theme-toggle"
    >
      <ActiveIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
