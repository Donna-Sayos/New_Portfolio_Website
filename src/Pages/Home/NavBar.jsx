import { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Box, Button, IconButton } from "@mui/material";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import LightbulbOutlineIcon from "@mui/icons-material/LightbulbOutline";

import { getNavStyles } from "../styles";
import { useThemeContext } from "../../context/ThemeProvider";

const Navbar = () => {
  const { darkMode, toggleTheme } = useThemeContext();
  const [activeTab, setActiveTab] = useState(false);

  const toggleNav = () => setActiveTab(!activeTab);
  const closeMenu = () => setActiveTab(false);

  // Close menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 500) closeMenu();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (window.innerWidth <= 1200) closeMenu();
  }, []);

  const styles = getNavStyles(darkMode);

  return (
    <Box sx={styles.navbar}>
      {/* Logo */}
      <Box>
        <img src="logo192.png" alt="Logo" style={styles.logo} height={40} width={40} />
      </Box>

      {/* Hamburger Menu (Mobile) */}
      <Box sx={styles.hamburger} onClick={toggleNav}>
        <span></span>
        <span></span>
        <span></span>
      </Box>

      {/* Navbar Items */}
      <Box
        component="ul"
        sx={{
          ...styles.navbarItems,
          flexDirection: { xs: "column", md: "row" },
          position: { xs: activeTab ? "absolute" : "fixed", md: "static" },
          top: { xs: "60px", md: "auto" },
          left: { xs: 0, md: "auto" },
          width: { xs: "100%", md: "auto" },
          background: { xs: darkMode ? "rgba(26,26,46,0.95)" : "rgba(236,224,209,0.95)", md: "transparent" },
          padding: { xs: activeTab ? "20px" : 0, md: 0 },
          display: { xs: activeTab ? "flex" : "none", md: "flex" },
          alignItems: "center",
          gap: styles.navbarItems.gap,
          listStyle: "none",
          m: 0,
          p: 0,
        }}
      >
        {["heroSection", "portfolio", "aboutMe", "testimonial"].map((section) => (
          <li key={section}>
            <ScrollLink
              to={section}
              spy
              smooth
              offset={-70}
              duration={500}
              onClick={closeMenu}
              className={activeTab ? "active" : ""}
            >
              {section === "heroSection"
                ? "Home"
                : section === "portfolio"
                ? "Portfolio"
                : section === "aboutMe"
                ? "About Me"
                : "Testimonials"}
            </ScrollLink>
          </li>
        ))}
      </Box>

      {/* Contact Button */}
      <ScrollLink to="contactMe" spy smooth offset={-70} duration={500}>
        <Button sx={styles.contactBtn}>Contact Me</Button>
      </ScrollLink>

      {/* Dark Mode Toggle */}
      <IconButton onClick={toggleTheme} sx={{ ml: 2 }}>
        {darkMode ? (
          <LightbulbOutlineIcon />
        ) : (
          <LightbulbIcon style={{ color: "yellow" }} />
        )}
      </IconButton>
    </Box>
  );
};

export default Navbar;
