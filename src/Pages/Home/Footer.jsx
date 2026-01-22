// Footer.jsx
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

import { getFooterStyles } from "../styles";
import { sections } from "../../data/sections";

const Footer = ({ darkMode }) => {
  const styles = getFooterStyles(darkMode);

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Box component="footer" sx={styles.footer_root} className="Footer_root">
      {/* Left: copyright */}
      <Typography sx={styles.copyright}>
        &copy; {new Date().getFullYear()} Donna Sayos. All rights reserved.
      </Typography>

      {/* Middle: section links */}
      <Box sx={styles.sections}>
        {sections.map(({ id, label }) => (
          <Button
            key={id}
            onClick={() => handleScroll(id)}
            sx={styles.sectionButtons}
          >
            {label}
          </Button>
        ))}
      </Box>

      {/* Right: social */}
      <Box sx={styles.socialIcons}>
        <a
          href="https://www.linkedin.com/in/dsayos/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedInIcon fontSize="large" sx={{ color: darkMode ? "#64b5f6" : "inherit" }} />
        </a>
      </Box>
    </Box>
  );
};

export default Footer;
