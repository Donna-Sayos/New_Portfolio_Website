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
            primary: darkMode ? "#ffffff" : "#a67c52", 
            secondary: darkMode ? "#cfcfcf" : "#8b6b4a",
          },
          background: {
            default: darkMode ? "#979aaa" : "#fef9f3", 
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
