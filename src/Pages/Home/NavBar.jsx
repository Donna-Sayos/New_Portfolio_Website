import React, { useState, useEffect, forwardRef } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Box, Button } from "@mui/material";

import ThemeToggle from "../../common/ThemeToggle";

import { getNavStyles } from "../styles";

const sections = [
  { id: "heroSection", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "aboutMe", label: "About Me" },
  { id: "portfolio", label: "Portfolio" },
  { id: "testimonials", label: "Testimonials" },
];

const Navbar = forwardRef(({ darkMode }, ref) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("heroSection");

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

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
    <Box ref={ref} sx={styles.navbar} className="navbar">
      <Box className="logo-container">
        <img src="logo192.png" alt="Logo" className="navLogo" style={styles.navLogo} />
      </Box>

      <Box className="hamburger" onClick={toggleMenu} sx={styles.hamburger}>
        <span></span>
        <span></span>
        <span></span>
      </Box>

      <Box
        component="ul"
        className={`navbar-items ${menuOpen ? "open" : ""}`}
        sx={{
          ...styles.navbarItems,
          flexDirection: { xs: "column", md: "row" },
          position: { xs: menuOpen ? "absolute" : "fixed", md: "static" },
          top: { xs: "65px", md: "auto" },
          left: { xs: 0, md: "auto" },
          width: { xs: "100%", md: "auto" },
          background: { xs: darkMode ? "rgba(26,26,46,0.95)" : "#dbc1ac", md: "transparent" },
          boxShadow: { xs: menuOpen ? "0 4px 6px rgba(0, 0, 0, 0.1)" : "none", md: "none" },
          padding: { xs: menuOpen ? "20px" : 0, md: 0 },
          display: { xs: menuOpen ? "flex" : "none", md: "flex" },
        }}
      >
        {sections.map(({ id, label }) => (
          <li key={id}>
            <ScrollLink
              to={id}
              smooth
              offset={-70}
              duration={500}
              onClick={() => {
                setActiveTab(id);
                menuOpen && closeMenu();
              }} // manual click
              className={activeTab === id ? "nav-link active" : "nav-link"} 
            >
              {label}
            </ScrollLink>
          </li>
        ))}
      </Box>

      <ScrollLink to="contactMe" spy smooth offset={-70} duration={500}>
        <Button className="contact-btn" sx={styles.contactBtn}>
          Contact Me
        </Button>
      </ScrollLink>

      <ThemeToggle />
    </Box>
  );
});

export default Navbar;
