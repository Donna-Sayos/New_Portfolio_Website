import { useState, createContext, useContext, useMemo } from "react";
import { ThemeProvider as MuiThemeProvider, createTheme, CssBaseline } from "@mui/material";

const ThemeContext = createContext(undefined);

export default function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false); // false = light, true = dark

  const toggleTheme = () => {
    setDarkMode(prev => !prev);
  };

  // Memoize theme to avoid unnecessary re-renders
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: { main: "#1976d2" },
          secondary: { main: "#f50057" },
          text: {
            primary: darkMode ? "#ffffff" : "#a67c52", // beige-ish for light mode
            secondary: darkMode ? "#cfcfcf" : "#8b6b4a",
          },
          background: {
            default: darkMode ? "#121212" : "#fef9f3", // optional lighter beige background
            paper: darkMode ? "#1d1d1d" : "#fff8f0",
          },
        },
      }),
    [darkMode]
  );

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
}

export const useThemeContext = () => useContext(ThemeContext);
