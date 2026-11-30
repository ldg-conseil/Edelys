"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
  }, []);

  if (!mounted) {
    // Rendu serveur : placeholder inerte, hors parcours de tabulation
    // pour éviter un bouton mort focusable avant hydration.
    return (
      <span
        aria-hidden="true"
        tabIndex={-1}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full"
      >
        <span className="h-5 w-5 block" />
      </span>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-pressed={isDark}
      aria-label={isDark ? "Activer le thème clair" : "Activer le thème sombre"}
      title={isDark ? "Activer le thème clair" : "Activer le thème sombre"}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-charcoal dark:text-creme hover:bg-charcoal/10 dark:hover:bg-white/10 transition-colors"
    >
      {isDark ? (
        <Sun className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
