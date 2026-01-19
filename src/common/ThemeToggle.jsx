import { IconButton, Box } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useThemeContext } from "../context/ThemeProvider";

const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useThemeContext();

  return (
    <IconButton
      onClick={toggleTheme}
      sx={{
        marginLeft: "15px",
        width: { xs: 38, sm: 40, md: 42 },
        height: { xs: 38, sm: 40, md: 42 },
        borderRadius: "50%",
        transition: "background-color 0.3s, transform 0.2s",
        backgroundColor: darkMode ? "#1e2436" : "#e2d4c0",
        "&:hover": {
          backgroundColor: darkMode ? "#2a2f45" : "#ddcab0",
        },
        "&:active": {
          transform: "scale(0.95)",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "transform 0.3s ease",
        }}
      >
        {darkMode ? (
          <DarkModeIcon
            sx={{
              fontSize: { xs: 18, sm: 20, md: 22 },
              color: "#90caf9",
            }}
          />
        ) : (
          <LightModeIcon
            sx={{
              fontSize: { xs: 18, sm: 20, md: 22 },
              color: "#c9a24d",
            }}
          />
        )}
      </Box>
    </IconButton>
  );
};

export default ThemeToggle;
