"use client";

import { IconButton } from "@astryxdesign/core/IconButton";
import { Moon, Sun } from "lucide-react";
import { useCallback } from "react";
import { useColorMode } from "./theme-provider";

const ThemeSwitcher = () => {
  const { mode, setMode } = useColorMode();
  const isDark = mode === "dark";
  const toggleMode = useCallback(() => {
    setMode(isDark ? "light" : "dark");
  }, [isDark, setMode]);

  return (
    <IconButton
      icon={isDark ? <Sun /> : <Moon />}
      label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggleMode}
      variant="ghost"
    />
  );
};

export { ThemeSwitcher };
