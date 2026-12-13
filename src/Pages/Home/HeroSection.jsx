import React, { useEffect, useState } from "react";
import { Box, Button, Typography  } from "@mui/material";
import { getHeroSectionStyles } from "../styles";
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import myResume from '../../common/myResume.pdf'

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
            <Box className="hero_section_content_wrapper" sx={styles.hero_section_content_wrapper}>
                <Box sx={styles.hero_section_content}>
                    <Typography sx={styles.section_title} component="p">Hey, I'm Donna</Typography>
                    <Typography sx={styles.hero_section_title} component="h1">
                        <Box component="span" sx={styles.hero_section_title_color}>Full Stack Developer</Box>
                        </Typography>
                        <Typography sx={styles.hero_section_description} component="p">
                            I am a full-stack web developer based in New York with several years of professional
                            experience building web applications. I am versatile, empathetic, organized, and driven,
                            always striving to create meaningful, user-friendly solutions. I have a curious mind and
                            am eager to learn and explore new technologies to continuously grow in the tech industry.
                        </Typography>
                </Box>
                
                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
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

                    <Button
                        variant="outlined"
                        sx={styles.hero_section_button}
                        component="a"
                        href={myResume}
                        download="Donna_Sayos_Resume.pdf"
                        aria-label="Download my resume"
                        startIcon={<FileDownloadIcon />}
                    >
                        Resume
                    </Button>
                </Box>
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
