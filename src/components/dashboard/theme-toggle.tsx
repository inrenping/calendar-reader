"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    setIsDark(stored === "dark" || (!stored && prefersDark));
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <Button onClick={toggle} size="icon" variant="ghost" className="h-8 w-8">
      {isDark ? (
        <Sun className="h-4 w-4 text-zinc-400 hover:text-zinc-100" />
      ) : (
        <Moon className="h-4 w-4 text-zinc-500 hover:text-zinc-800" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
