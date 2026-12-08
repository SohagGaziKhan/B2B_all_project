import { createContext, useContext, useState, useEffect } from "react";

const ThemeCtx = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem("gb_theme") || "light");
  const [lang, setLang] = useState(() => localStorage.getItem("gb_lang") || "en");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("gb_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("gb_lang", lang);
  }, [lang]);

  function toggleTheme() { setTheme(t => t === "light" ? "dark" : "light"); }
  function toggleLang() { setLang(l => l === "en" ? "bn" : "en"); }

  return (
    <ThemeCtx.Provider value={{ theme, toggleTheme, lang, toggleLang }}>
      {children}
    </ThemeCtx.Provider>
  );
}

export function useTheme() { return useContext(ThemeCtx); }
