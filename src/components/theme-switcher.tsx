"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";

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

const modes: { value: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

export function ThemeSwitcher() {
  const [mode, setMode] = useState<ThemeMode | null>(null);
  const detailsRef = useRef<HTMLDetailsElement>(null);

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
  const ActiveIcon = modes.find((item) => item.value === activeMode)?.Icon ?? Moon;

  function chooseMode(value: ThemeMode) {
    window.localStorage.setItem(THEME_STORAGE_KEY, value);
    setMode(value);
    applyTheme(value);
    detailsRef.current?.removeAttribute("open");
  }

  return (
    <details ref={detailsRef} className="theme-menu">
      <summary aria-label={`Appearance: ${activeMode}. Choose theme.`} className="theme-menu-trigger">
        <ActiveIcon className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Appearance: {activeMode}. Choose theme.</span>
      </summary>
      <div className="theme-menu-panel" role="group" aria-label="Color theme">
        <p className="theme-menu-label">Appearance</p>
        {modes.map(({ value, label, Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={mode === value}
            onClick={() => chooseMode(value)}
            className="theme-menu-option"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            <span>{label}</span>
            {mode === value ? <Check className="ml-auto h-4 w-4" aria-hidden="true" /> : null}
          </button>
        ))}
      </div>
    </details>
  );
}
