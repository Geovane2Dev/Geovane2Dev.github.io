"use client";

import { useTheme } from "next-themes";
import { ChevronDown, SunMoon } from "lucide-react";

export default function ThemeSelector() {
  const { theme, setTheme } = useTheme();

  return (
    <label className="relative flex h-9 min-w-9 items-center justify-center gap-2 rounded-md border border-line text-muted transition-colors hover:border-accent hover:text-accent sm:px-2.5">
      <SunMoon size={17} strokeWidth={1.8} aria-hidden="true" />
      <select
        aria-label="Color theme"
        value={theme ?? "system"}
        onChange={(event) => setTheme(event.currentTarget.value)}
        className="absolute inset-0 z-10 h-full w-full cursor-pointer appearance-none opacity-0 sm:static sm:h-auto sm:w-[4.75rem] sm:cursor-pointer sm:opacity-100 sm:bg-transparent sm:text-xs sm:font-medium sm:text-ink sm:outline-none"
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
      <ChevronDown
        size={14}
        className="hidden text-muted sm:block"
        aria-hidden="true"
      />
    </label>
  );
}
