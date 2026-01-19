import React, { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import { getHeroSectionStyles } from "../styles";
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const HeroSection = ({ darkMode, navbarRef }) => {
    const [topMargin, setTopMargin] = useState(80);
    const [imgSpin, setImgSpin] = useState(false);

    const styles = getHeroSectionStyles(darkMode, imgSpin);


    useEffect(() => {
        const calculateMargin = () => {
            if (navbarRef?.current) {
            const navbarHeight = navbarRef.current.offsetHeight;
            setTopMargin(navbarHeight + 30); // 30px extra spacing
            }
        };
        calculateMargin();
        window.addEventListener("resize", calculateMargin);
        return () => window.removeEventListener("resize", calculateMargin);
    }, [navbarRef]);

    return (
        <Box component="section" id="heroSection" sx={{ ...styles.hero_section, marginTop: `${topMargin}px` }}>
            <Box sx={styles.hero_section_content_wrapper}>
                <Box sx={styles.hero_section_content}>
                    <p sx={styles.section_title}>Hey, I'm Donna</p>
                    <h1 sx={styles.hero_section_title}>
                    <span sx={styles.hero_section_title_color}>Full Stack</span> <br /> Developer
                    </h1>
                    <p sx={styles.hero_section_description}>
                    I am a full-stack web developer based in New York with several years of professional
                    experience building web applications. I am versatile, empathetic, organized, and driven,
                    always striving to create meaningful, user-friendly solutions. I have a curious mind and
                    am eager to learn and explore new technologies to continuously grow in the tech industry.
                    </p>
                </Box>
                <Button
                    variant="contained"
                    sx={styles.hero_section_button}
                    component="a"
                    href="https://www.linkedin.com/in/dsayos/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Visit my LinkedIn profile"
                    startIcon={<LinkedInIcon />}
                >
                    Get In Touch
                </Button>
            </Box>
            <Box sx={styles.hero_section_img_wrapper}>
                <Box
                    component="img"
                    src="me_.png"
                    alt="Me"
                    onClick={() => setImgSpin(!imgSpin)}
                    sx={styles.hero_section_img}
                />
            </Box>
        </Box>
    );
};

export default HeroSection;
