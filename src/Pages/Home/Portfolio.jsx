import React from "react";
import { Box, Typography, Button } from "@mui/material";

import { PROJECTS } from "../../data/projects";
import { getPortfolioStyles } from "../../Pages/styles";

const Portfolio = ({ darkMode }) => {
  const styles = getPortfolioStyles(darkMode);

  return (
    <Box component="section" id="portfolio" sx={styles.portfolio_root}>
      
      {/* Top Titles */}
      <Box className="portfolio_top" sx={styles.portfolio_top}>
        <Typography className="sub3" variant="h5" sx={styles.sub3}>
          My Recent Work
        </Typography>
        <Typography className="sub3_" variant="h3" sx={styles.sub3_}>
          Portfolio
        </Typography>
      </Box>

      {/* Portfolio Grid */}
      <Box
        className="container portfolio_container"
        sx={styles.portfolio_container}
      >
        {PROJECTS.map(
          ({ image, title, description, skills, github, demo }, index) => (
            <Box
              key={index}
              component="article"
              className="portfolio_item"
              sx={styles.portfolio_item}
            >
              {/* Image */}
              <Box className="item_img" sx={styles.item_img}>
                <Box
                  component="img"
                  src={image}
                  alt={title}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </Box>

              {/* Text */}
              <Typography
                component="h3"
                sx={styles.portfolio_h3}
              >
                {title}
              </Typography>

              <Typography
                component="h4"
                sx={styles.portfolio_h4}
              >
                {description}
              </Typography>

              <Typography
                component="h5"
                sx={styles.portfolio_h5}
              >
                {skills}
              </Typography>

              {/* Buttons */}
              <Box className="portfolio_btn" sx={styles.portfolio_btn}>
                <Button
                  variant="outlined"
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  sx={styles.portfolio_secondary_btn}
                >
                  Github
                </Button>
                
                {index === 0 && (
                  <Button
                    variant="contained"
                    href={demo}
                    target="_blank"
                    rel="noreferrer"
                    sx={styles.portfolio_primary_btn} 
                  >
                    Live Demo
                  </Button>
                )}
              </Box>
            </Box>
          )
        )}
      </Box>
    </Box>
  );
};

export default Portfolio;