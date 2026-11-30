"use client";

import { LinkProvider } from "@astryxdesign/core/Link";
import type { ThemeMode } from "@astryxdesign/core/theme";
import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import Link from "next/link";
import type { ReactNode } from "react";
import { createContext, use, useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "theme";
const THEME_CHANGE_EVENT = "theme-change";

interface ColorModeContextValue {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

const ColorModeContext = createContext<ColorModeContextValue | null>(null);

const useColorMode = () => {
  const context = use(ColorModeContext);
  if (!context) {
    throw new Error("useColorMode must be used within ThemeProvider");
  }
  return context;
};

const isThemeMode = (value: string | null): value is ThemeMode =>
  value === "light" || value === "dark" || value === "system";

const readStoredMode = (): ThemeMode => {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return isThemeMode(stored) ? stored : "system";
};

const getServerSnapshot = (): ThemeMode => "system";

const subscribe = (onStoreChange: () => void) => {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
};

const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const mode = useSyncExternalStore(
    subscribe,
    readStoredMode,
    getServerSnapshot,
  );

  const setMode = useCallback((next: ThemeMode) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  return (
    <ColorModeContext value={{ mode, setMode }}>
      <Theme mode={mode} theme={neutralTheme}>
        <LinkProvider component={Link}>{children}</LinkProvider>
      </Theme>
    </ColorModeContext>
  );
};

export { ThemeProvider, useColorMode };
