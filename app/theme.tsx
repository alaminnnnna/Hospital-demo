"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Theme = { id: string; name: string; swatch: string; ink: string };

export const themes: Theme[] = [
  { id: "porcelain", name: "Porcelain", swatch: "#f6f1e7", ink: "#1d1a16" },
  { id: "white", name: "White", swatch: "#ffffff", ink: "#141414" },
  { id: "black", name: "Black", swatch: "#101010", ink: "#f4f1ea" },
  { id: "liquid-glass", name: "Liquid Glass", swatch: "#dfe9e4", ink: "#16211c" },
  { id: "ocean", name: "Ocean", swatch: "#dcebf2", ink: "#10222e" },
  { id: "rose", name: "Rose", swatch: "#f7e3e0", ink: "#2b1714" },
  { id: "midnight", name: "Midnight", swatch: "#171c2e", ink: "#eceaf4" },
  { id: "honey", name: "Honey", swatch: "#f7ead0", ink: "#2a1f0d" },
  { id: "forest", name: "Forest", swatch: "#e2ecdd", ink: "#17251a" },
  { id: "terracotta", name: "Terracotta", swatch: "#f3ddd2", ink: "#2c1710" },
  { id: "lavender", name: "Lavender", swatch: "#e8e2f4", ink: "#211a33" },
  { id: "slate", name: "Slate", swatch: "#e3e6e8", ink: "#1b2126" },
  { id: "espresso", name: "Espresso", swatch: "#241a14", ink: "#f2e7da" },
];

export function buzz(pattern: number | number[] = 12) {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      /* haptics are optional */
    }
  }
}

type ThemeState = {
  theme: string;
  pickerOpen: boolean;
  choose: (id: string) => void;
  openPicker: () => void;
  closePicker: () => void;
};

const ThemeContext = createContext<ThemeState>({
  theme: "porcelain",
  pickerOpen: false,
  choose: () => {},
  openPicker: () => {},
  closePicker: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState("porcelain");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("lumen-theme");
    if (saved && themes.some((t) => t.id === saved)) {
      setTheme(saved);
      document.documentElement.dataset.theme = saved;
    } else {
      setPickerOpen(true);
    }
    setReady(true);
  }, []);

  const choose = useCallback((id: string) => {
    setTheme(id);
    document.documentElement.dataset.theme = id;
    window.localStorage.setItem("lumen-theme", id);
    const meta = document.querySelector('meta[name="theme-color"]');
    const found = themes.find((t) => t.id === id);
    if (meta && found) meta.setAttribute("content", found.swatch);
    buzz([10, 30, 10]);
    setPickerOpen(false);
  }, []);

  const openPicker = useCallback(() => {
    buzz(10);
    setPickerOpen(true);
  }, []);

  const closePicker = useCallback(() => setPickerOpen(false), []);

  return (
    <ThemeContext.Provider value={{ theme, pickerOpen: ready && pickerOpen, choose, openPicker, closePicker }}>
      {children}
    </ThemeContext.Provider>
  );
}
