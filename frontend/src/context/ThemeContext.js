import { createContext, useState } from "react";

export const ThemeContext = createContext();

const lightTheme = {
  mode: "light",
  background: "#FFF6E5",       // warm cream
  card: "#FFE8C7",
  text: "#3A2E1F",
  subText: "#6B5A45",
  accent: "#FF9800",
};

const darkTheme = {
  mode: "dark",
  background: "#121212",
  card: "#1E1E1E",
  text: "#EDEDED",
  subText: "#AAAAAA",
  accent: "#FFB74D",
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(lightTheme);

  const toggleTheme = () => {
    setTheme((t) => (t.mode === "light" ? darkTheme : lightTheme));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
