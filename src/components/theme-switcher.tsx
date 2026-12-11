"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

type ThemeMode = "light" | "dark" | "system";

const THEME_STORAGE_KEY = "adnan-portfolio-theme";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => {
    finished: Promise<void>;
  };
};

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

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const nextMode = effectiveTheme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const updateTheme = () => {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextMode);
      flushSync(() => setMode(nextMode));
      applyTheme(nextMode);
    };
    const viewTransitionDocument = document as ViewTransitionDocument;
    const startViewTransition = viewTransitionDocument.startViewTransition;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!startViewTransition || reduceMotion || !CSS.supports("clip-path", "circle(1px at 0 0)")) {
      updateTheme();
      return;
    }

    const toggleBounds = event.currentTarget.getBoundingClientRect();
    const originX = toggleBounds.left + toggleBounds.width / 2;
    const originY = toggleBounds.top + toggleBounds.height / 2;
    const revealRadius = Math.hypot(
      Math.max(originX, window.innerWidth - originX),
      Math.max(originY, window.innerHeight - originY)
    );

    root.style.setProperty("--theme-reveal-x", `${originX}px`);
    root.style.setProperty("--theme-reveal-y", `${originY}px`);
    root.style.setProperty("--theme-reveal-radius", `${revealRadius}px`);

    const transition = startViewTransition.call(viewTransitionDocument, updateTheme);
    const clearRevealPosition = () => {
      root.style.removeProperty("--theme-reveal-x");
      root.style.removeProperty("--theme-reveal-y");
      root.style.removeProperty("--theme-reveal-radius");
    };
    void transition.finished.then(clearRevealPosition, clearRevealPosition);
  }

  return (
    <button
      type="button"
      aria-label={`Switch to ${effectiveTheme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${effectiveTheme === "dark" ? "light" : "dark"} theme`}
      onClick={toggleTheme}
      className="theme-toggle"
    >
      <span className="theme-toggle-frame" aria-hidden="true">
        <ActiveIcon className="h-[18px] w-[18px] sm:h-3.5 sm:w-3.5" strokeWidth={1.75} />
      </span>
    </button>
  );
}
