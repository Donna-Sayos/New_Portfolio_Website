
import React, { useState } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { FEEDBACKS } from "../../data/feedback";
import { getTestimonialStyles } from "../../Pages/styles";

const Testimonials = ({ darkMode }) => {
  const styles = getTestimonialStyles(darkMode);
  const [current, setCurrent] = useState(0);
  const total = FEEDBACKS.length;

  const handlePrev = () => setCurrent((prev) => (prev - 1 + total) % total);
  const handleNext = () => setCurrent((prev) => (prev + 1) % total);

  return (
    <Box component="section" sx={styles.testimonials_root} id="testimonials">
      {/* Top Titles */}
      <Box className="top" sx={styles.top}>
        <Typography className="sub4" variant="h5" sx={styles.sub4}>
          Feedback From My Peers
        </Typography>
        <Typography className="sub4_" variant="h3" sx={styles.sub4_}>
          Testimonials
        </Typography>
      </Box>

      {/* Slider */}
      <Box sx={{ position: "relative", mt: 6, height: 400 }}>
        {/* Arrow Buttons */}
        <IconButton
          onClick={handlePrev}
          sx={{
            position: "absolute",
            left: 0,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 10,
            color: darkMode ? "#fff" : "#5C5900",
            "&:hover": { backgroundColor: "transparent" },
          }}
        >
          <ArrowBackIosNewIcon sx={{ fontSize: { xs: 20, sm: 25, md: 35 } }} />
        </IconButton>

        <IconButton
          onClick={handleNext}
          sx={{
            position: "absolute",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 10,
            color: darkMode ? "#fff" : "#5C5900",
            "&:hover": { backgroundColor: "transparent" },
          }}
        >
          <ArrowForwardIosIcon sx={{ fontSize: { xs: 20, sm: 25, md: 35 } }} />
        </IconButton>

        {/* Testimonial Slides */}
        {FEEDBACKS.map((feedback, index) => {
          const isActive = index === current;
          return (
            <Box
              key={index}
              className="testimonial"
              sx={{
                ...styles.testimonial,
                display: isActive ? "block" : "none", // only active slide occupies space
                width: { xs: "100%", sm: "70%", md: "50%" },
                mx: "auto",
              }}
            >
              <Box className="peer_img" sx={styles.peer_img}>
                <img
                  src={feedback.image}
                  alt={feedback.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>

              <Box className="name_social" sx={styles.name_social}>
                <Typography sx={{ color: darkMode ? "#90caf9" : "#a9746e" }} variant="h4">{feedback.name}</Typography>
              </Box>

              <Typography sx={styles.testimonial_text}>{feedback.feedback}</Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default Testimonials;
