import React from "react";
import DoneAllRoundedIcon from '@mui/icons-material/DoneAllRounded';
import CheckRounded from '@mui/icons-material/CheckRounded';
import { Box, Typography } from "@mui/material";

import { getSkillStyles } from "../../Pages/styles";

const Skills = ({ darkMode }) => {
  const styles = getSkillStyles(darkMode);

  const proficientSkills = [
    "Javascript", "React", "Redux", "Node", "Git", "Github",
    "Express", "PostgreSQL", "HTML", "CSS",
    "React Native", "Expo", "RESTful APIs", "JSON"
  ];

  const familiarSkills = [
    "C++", "Python", "TypeScript", "StoryBlok", "SQL", "Sequelize", "Webpack", "Material UI", "Bootstrap", "Tailwind", "Firebase", "Cronjob", "Stripe",
    "Puppeteer", "Nodemailer", "Emailjs", "Jasmine", "Mocha", "Chai"
  ];

  return (
    <Box component="section" id="skills" sx={{ ...styles.skill_root, px: { xs: 2, md: 8 } }}>
      {/* Titles */}
      <div className="skill_titles_wrapper" sx={styles.skill_titles_wrapper}>
        <Typography sx={styles.sub2} variant="h5">Skills I Have</Typography>
        <Typography sx={styles.sub2_} variant="h3">Skills</Typography>
      </div>

      <Box className="skill-container" sx={styles.skill_container}>
        {/* Proficient Skills */}
        <Box sx={styles.skill_card}>
          <Typography sx={styles.skill_card_title} variant="h4">
            Proficient Skills
          </Typography>
          <Box sx={styles.skill_content}>
            {proficientSkills.map((skill) => (
              <Box key={skill} sx={styles.skill_details}>
                <DoneAllRoundedIcon sx={styles.check_icon} />
                <Typography variant="h6" sx={{ paddingRight: "15px" }}>{skill}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Familiar Skills */}
        <Box sx={styles.skill_card}>
          <Typography sx={styles.skill_card_title} variant="h4">
            Familiar
          </Typography>
          <Box sx={styles.skill_content}>
            {familiarSkills.map((skill) => (
              <Box key={skill} sx={styles.skill_details}>
                <CheckRounded sx={styles.check_icon} />
                <Typography variant="h6">{skill}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Skills;
