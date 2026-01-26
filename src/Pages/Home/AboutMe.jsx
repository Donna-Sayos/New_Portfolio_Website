import React from "react";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import SchoolIcon from "@mui/icons-material/School";
import { Box, Typography } from "@mui/material";

import { getAboutStyles } from "../../Pages/styles";

const AboutMe = ({ darkMode }) => {
  const styles = getAboutStyles(darkMode);

  return (
    <Box component="section" id="aboutMe" sx={styles.about_root}>
      {/* Top Titles */}
      <Box sx={styles.about_top}>
        <Typography variant="h5" sx={styles.sub1}>
          Get To Know
        </Typography>
        <Typography variant="h3" sx={styles.sub1_}>
          About Me
        </Typography>
      </Box>

      {/* Certificate Image */}
    <Box sx={styles.about_me_img}>
        <img
        src="GH_Certificate.png"
        alt="Grace Hopper Certification"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
    </Box>

      {/* Cards */}
      <Box sx={styles.about_cards_container}>
        <Box sx={styles.about_card}>
          <WorkspacePremiumIcon sx={styles.about_icon} />
          <Typography variant="h6" sx={{ mb: 1 }}>
            Industry Experience
          </Typography>
          <Typography variant="body1" sx={styles.about_card_h3}>
            3-4 years
          </Typography>
        </Box>

        <Box sx={styles.about_card}>
          <SchoolIcon sx={styles.about_icon} />
          <Typography variant="h6" sx={{ mb: 1 }}>
            Software Engineer Certificate
          </Typography>
          <Typography variant="body1" sx={styles.about_card_h3}>
            553 hours of Full-stack Web Development
          </Typography>
        </Box>
      </Box>

      {/* Description */}
      <Typography sx={{...styles.about_content_p, mx: "auto" }}>
        I was born and raised in the Philippines and am currently a full-stack web developer based in New York City. My passion for learning and building technology led me to attend the Software Engineering Immersive Bootcamp through the Grace Hopper Program at Fullstack Academy.
        <br />
        In addition to my formal training, I bring several years of professional work experience that have shaped my ability to adapt quickly, collaborate effectively, and deliver reliable results. I’m comfortable taking ownership of projects, learning new technologies as needed, and working in fast-paced environments. I take pride in creating thoughtful, well-built solutions and consistently adding value through my work.
      </Typography>
    </Box>
  );
};

export default AboutMe;
