export const getNavStyles = (darkMode) => ({
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: { xs: "10px 20px", sm: "12px 50px", md: "15px 85px" },
    background: darkMode
      ? "#4c516d"
      : "rgba(236, 224, 209, 0.95)",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    width: "100%",
    zIndex: 1000,
  },

  navbarItems: {
    display: { xs: "none", md: "flex" },
    alignItems: "center",
    gap: { xs: "15px", sm: "30px", md: "42px" },
    listStyle: "none",
    margin: 0,
    padding: 0,
    textAlign: "center",
    "& li a": {
      textDecoration: "none",
      color: darkMode ? "#ffffff" : "#5b4636",
      fontSize: { xs: "14px", sm: "15px", md: "16px" },
      fontWeight: 600,
      lineHeight: "24px",
      cursor: "pointer",
      transition: "color 0.3s, text-shadow 0.3s, transform 0.2s",
      textShadow: darkMode
        ? "0 1px 3px rgba(0,0,0,0.5)"
        : "0 1px 2px rgba(0,0,0,0.2)",
      "&:hover": {
        color: darkMode ? "#adcbe3" : "rgba(91, 70, 54, 0.55)",
        textShadow: darkMode
          ? "0 4px 10px rgba(0,0,0,0.8)"
          : "0 2px 5px rgba(0,0,0,0.4)",
        transform: darkMode
          ? "translateY(-3px) scale(1.02)"
          : "translateY(-2px)",
      },
      "&.active": {
        color: darkMode ? "#99b9d6" : "#8b5e4c",
        textShadow: darkMode
          ? "0 5px 12px rgba(0,0,0,0.9)" 
          : "0 3px 6px rgba(0,0,0,0.5)",
        transform: darkMode ? "translateY(-3px) scale(1.03)" : "translateY(-2px)",
      },
    },
  },

  navLogo: {
    height: "40px",
    width: "40px",
    marginRight: "20px"
  },

  hamburger: {
    display: { xs: "block", md: "none" },
    cursor: "pointer",
    marginLeft: { xs: "auto", md: 0 },
    "& span": {
      display: "block",
      width: { xs: "20px", sm: "22px", md: "25px" },
      height: { xs: "2px", sm: "3px", md: "3px" },
      backgroundColor: darkMode ? "#ffffff" : "#5b4636",
      margin: "4px 0",
      transition: "0.4s",
    },
  },

  contactBtn: {
    marginLeft: "15px",
    display: { xs: "none", md: "inline-block" },
    textDecoration: "none",
    border: `1px solid ${darkMode ? "#90caf9" : "#a9746e"}`,
    color: darkMode ? "#90caf9" : "#a9746e",
    padding: { xs: "6px 12px", sm: "7px 14px", md: "8px 16px" },
    borderRadius: "4px",
    fontWeight: 600,
    fontSize: { xs: "12px", sm: "14px", md: "16px" },
    cursor: "pointer",
    "&:hover": {
        backgroundColor: darkMode ? "#90caf9" : "#8b5e53",
        color: "#fff",
    },  
 },
});

export const getHeroSectionStyles = (darkMode, imgSpin) => ({
  hero_section: { 
    display: "grid", 
    gridTemplateColumns: "repeat(2, 1fr)", 
    padding: { xs: "0px 10px 80px 10px", sm: "0px 10px 80px 30px", md: "0px 30px 110px 30px" }, 
    alignItems: "center", 
    justifyContent: "space-between", 
    gap: { xs: "0px", sm: "10px", md: "20px" } 
  },

  hero_section_content_wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: { xs: "20px", md: "32px" },
  },
  
  hero_section_content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: { xs: "20px", md: "32px" },
  },

  section_title: {
    fontSize: { xs: "18px", sm: "20px", md: "24px" },
    fontWeight: 500,
    color: darkMode ? "#cfcfcf" : "#5b4636",
  },

  hero_section_title: {
    color: darkMode ? "#ffffff" : "#5b4636",
    fontSize: { xs: "32px", sm: "48px", md: "74px" },
    fontWeight: 700,
    lineHeight: { xs: "40px", sm: "60px", md: "90px" },
  },

  hero_section_title_color: {
    color: darkMode ? "#90caf9" : "#a9746e",
  },

  hero_section_description: {
    color: darkMode ? "#cfcfcf" : "#8b6b4a",
    fontSize: { xs: "16px", sm: "18px", md: "24px" },
    fontWeight: 400,
    lineHeight: { xs: "24px", sm: "28px", md: "36px" },
  },

  hero_section_button: {
    marginTop: { xs: "16px", md: "21px" },
    padding: { xs: "10px 20px", sm: "12px 24px", md: "14px 28px" },
    fontSize: { xs: "14px", sm: "16px", md: "18px" },
    fontWeight: 600,
    textTransform: "none",
    borderRadius: "6px",
    backgroundColor: darkMode ? "#90caf9" : "#a9746e",
    color: darkMode ? "#1a1a2e" : "#ffffff",
    boxShadow: darkMode
      ? "0 4px 12px rgba(144, 202, 249, 0.35)"
      : "0 4px 10px rgba(169, 116, 110, 0.35)",
    transition: "all 0.25s ease",
    "&:hover": {
      backgroundColor: darkMode ? "#64b5f6" : "#8b5e53",
      boxShadow: darkMode
        ? "0 6px 18px rgba(144, 202, 249, 0.5)"
        : "0 6px 16px rgba(139, 94, 83, 0.5)",
      transform: "translateY(-2px)",
    },
    "&:active": {
      transform: "translateY(0px)",
      boxShadow: "0 3px 8px rgba(0,0,0,0.25)",
    },
  },

  hero_section_img_wrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    perspective: "1000px",
  },

  hero_section_img: {
    height: "auto",
    maxWidth: { xs: "200px", sm: "300px", md: "400px" },
    borderRadius: "8px",
    cursor: "pointer",

    transform: imgSpin ? "rotateY(360deg)" : "rotateY(0deg)",
    transition: "transform 0.8s ease-in-out",
    transformStyle: "preserve-3d",

    "&:hover": {
      transform: imgSpin
        ? "rotateY(360deg) scale(1.03)"
        : "rotateY(0deg) scale(1.03)",
    },
  },
});

export const getSkillStyles = (darkMode) => ({
  skill_root: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "30px",
    padding: { xs: "0px 10px 80px 10px", sm: "0px 10px 80px 10px", md: "0px 30px 110px 30px" }, 
  },

  skill_titles_wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "5px",
  },

  skill_container: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr" },
    gridAutoRows: "auto", // let rows size to content
    gap: { xs: "10px", sm: "15px", md: "30px" },
    justifyContent: "center",
  },

  skill_card: {
    margin: "10px auto",
    minWidth: "213px",
    background: darkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(0,0,0,0.05)",
    backdropFilter: "blur(2px)",
    border: darkMode
      ? "1px solid rgba(255, 255, 255, 0.2)"
      : "1px solid rgba(0,0,0,0.2)",
    borderRightColor: darkMode
      ? "rgba(255, 255, 255, 0.1)"
      : "rgba(0,0,0,0.1)",
    borderBottomColor: darkMode
      ? "rgba(255, 255, 255, 0.1)"
      : "rgba(0,0,0,0.1)",
    boxShadow: "0 20px 30px rgba(0, 0, 0, 0.1)",
    padding: { xs: "1rem", sm: "1.5rem 3rem", md: "2rem 3rem" },
    borderRadius: { xs: "1rem", sm: "1.5rem", md: "2rem" },
    fontSize: { xs: "14px", sm: "18px", md: "20px" },
    transition: "transform 0.3s ease",
    "&:hover": {
      transform: "scale(1.1)",
      cursor: "default",
    },
  },

  skill_card_title: {
    textAlign: "center",
    marginBottom: "1rem",
    color: darkMode ? "#7fbf9b" : "#5A7D57",
    fontSize: { xs: "1rem", sm: "1.2rem", md: "1.5rem" },
  },

  skill_content: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "1fr", md: "1fr 1fr" },
    rowGap: { xs: "0.4rem", sm: "0.8rem", md: "1rem" },
  },

  skill_details: {
    display: "flex",
    gap: { xs: "0.4rem", sm: "0.8rem", md: "1rem" },
  },

  check_icon: {
    marginTop: "6px",
    marginLeft: "15px",
    color: darkMode ? "#ffc107" : "#E89E00",
    fontSize: { xs: "14px", sm: "18px", md: "20px" },
  },

  sub2: {
    color: darkMode ? "#90caf9" : "#a9746e",
    fontSize: { xs: "1rem", sm: "1.3rem", md: "1.5rem" },
    textAlign: "center",
    position: "relative",
    top: { xs: "5%", sm: "10%", md: "5%" },
    left: { xs: "0%", sm: "10%", md: "0%" },
  },

  sub2_: {
    marginTop: "0.5rem",
    fontSize: { xs: "2rem", sm: "3rem" },
    textAlign: "center",
    position: "relative",
    top: { xs: "5%", sm: "10%", md: "6%" },
    left: { xs: "0%", sm: "10%", md: "0%" },
  },
});

export const getAboutStyles = (darkMode) => ({
  about_root: {
    width: "100%", 
    padding: { xs: "0px 10px 80px 10px", sm: "0px 10px 80px 10px", md: "0px 30px 110px 30px"} 
  },

  about_container: {
    display: "grid",
    gridTemplateRows: "auto auto", // top row for image, bottom row for cards + text
    gap: { xs: "10px", sm: "20px" },
    justifyContent: "center",
    alignItems: "start", 
  },

  about_me_img: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    justifySelf: "center",
    margin: "0 auto 30px",
    width: "100%",
    height: "auto",
    maxWidth: { xs: "200px", sm: "300px", md: "400px" },
    borderRadius: "8px",
    boxShadow: darkMode
      ? "0 10px 20px rgba(0,0,0,0.5)"
      : "0 10px 20px rgba(0,0,0,0.3)",
  },

  about_cards_container: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 22rem)" },
    gap: { xs: "40px", sm: "40px" },
    justifyContent: "center",
    width: "100%",
    margin: "60px auto",
  },

  about_top: {
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    textAlign: "center",
    gap: { xs: "0.5rem", sm: "1rem" },
    marginBottom: { xs: "1rem", sm: "2rem" },
  },

  sub1: {
    color: darkMode ? "#90caf9" : "#a9746e",
    fontSize: { xs: "1.2rem", sm: "1.5rem" },
  },

  sub1_: {
    fontSize: { xs: "2rem", sm: "3rem" },
  },

  about_card: {
    background: darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
    backdropFilter: "blur(2px)",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 20px 30px rgba(0,0,0,0.1)",
    width: { xs: "100%", sm: "22rem" },
    height: { xs: "12rem", sm: "14rem" },
    borderRadius: { xs: "1rem", sm: "1.5rem" },
    padding: { xs: "1rem", sm: "2rem" },
    textAlign: "center",
    transition: "transform 0.3s ease",
    "&:hover": {
      transform: "scale(1.05)",
      cursor: "default",
    },
    justifySelf: "center",
  },

  about_icon: {
    marginBottom: "0.8rem",
    fontSize: { xs: 40, sm: 50 },
    color: darkMode ? "#ffc107" : "#69660E",
  },

  about_card_h3: {
    color: darkMode ? "#ffc107" : "#6B3D00",
  },

  about_content_p: {
    fontSize: { xs: "1rem", sm: "1.15rem" },
    lineHeight: { xs: "1.8rem", sm: "2.5rem" },
    textAlign: "center",
    marginTop: { xs: "1rem", sm: "2rem" },
    maxWidth: "950px"
  },
});

export const getPortfolioStyles = (darkMode) => ({
  portfolio_root: {
    width: "100%", 
    padding: { xs: "0px 10px 80px 10px", sm: "0px 10px 80px 10px", md: "0px 30px 110px 30px"} 
  },

  portfolio_top: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    mb: { xs: 4, md: 6 },
    textAlign: "center",
  },

  sub3: {
    color: darkMode ? "#90caf9" : "#a9746e",
    fontSize: { xs: "1.1rem", sm: "1.3rem", md: "1.5rem" },
  },

  sub3_: {
    fontSize: { xs: "2rem", sm: "3rem" },
  },

  portfolio_container: {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(2, 1fr)",
      md: "repeat(2, 1fr)",
      lg: "repeat(3, 1fr)",
    },
    gap: { xs: "2.5rem", sm: "0.5rem", md: "3.5rem" },
    justifyContent: "center",
    alignItems: "stretch",
    mt: { xs: 4, md: 6 },
  },

  portfolio_item: {
    background: darkMode
      ? "rgba(255,255,255,0.05)"
      : "rgba(0,0,0,0.05)",
    border: darkMode
      ? "1px solid rgba(255,255,255,0.2)"
      : "1px solid rgba(0,0,0,0.2)",
    borderRightColor: darkMode
      ? "rgba(255,255,255,0.1)"
      : "rgba(0,0,0,0.1)",
    borderBottomColor: darkMode
      ? "rgba(255,255,255,0.1)"
      : "rgba(0,0,0,0.1)",
    boxShadow: "0 20px 30px rgba(0,0,0,0.1)",
    borderRadius: { xs: "1.2rem", md: "2rem" },
    padding: { xs: "1rem", md: "1.2rem" },
    transition: "transform 0.3s ease",
    textAlign: "center",

    "&:hover": {
      transform: "scale(1.05)",
      cursor: "default",
    },
  },

  item_img: {
    borderRadius: { xs: "1rem", md: "1.5rem" },
    overflow: "hidden",
    mb: 2,
  },

  portfolio_h3: {
    color: darkMode ? "#90caf9" : "#a9746e",
    fontSize: { xs: "1.4rem", sm: "1.6rem", md: "2rem" },
    mt: "1.2rem",
    mb: "1.5rem",
  },

  portfolio_h4: {
    fontSize: { xs: "1.1rem", md: "1.3rem" },
    mb: "1.5rem",
  },

  portfolio_h5: {
    fontSize: { xs: "0.9rem", md: "1rem" },
    color: darkMode ? "#cfcf3f" : "#5C5900",
    mb: "2rem",
  },

  portfolio_btn: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    mt: "1rem",
  },

  portfolio_secondary_btn: {
    backgroundColor: darkMode && "rgba(231, 239, 246, 0.85)",
  },

  portfolio_primary_btn: {},
});

export const getTestimonialStyles = (darkMode) => ({
  testimonials_root: {
    width: "100%",
    padding: { xs: "0px 10px 80px 10px", sm: "0px 10px 80px 10px", md: "0px 30px 110px 30px"}, 
    textAlign: "center",
    marginBottom: { xs: "100px", sm: "200px", md: "300px", lg: "300px" },
  },

  top: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    mb: { xs: 4, sm: 6, md: 8 },
    textAlign: "center",
  },

  sub4: {
    color: darkMode ? "#90caf9" : "#a9746e",
    fontSize: { xs: "1.1rem", sm: "1.3rem", md: "1.5rem" },
  },

  sub4_: {
    fontSize: { xs: "2rem", sm: "3rem" },
  },

  testimonial: {
    textAlign: "center",
    fontSize: { xs: "1rem", sm: "1.2rem", md: "1.4rem" },
    padding: { xs: "1.5rem", sm: "2rem" },
    userSelect: "none",
    background: darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
    borderRadius: "1.5rem",
    boxShadow: "0 15px 30px rgba(0,0,0,0.1)",
    transition: "all 0.3s ease",
  },

  peer_img: {
    width: { xs: "8rem", sm: "10rem", md: "12rem", lg: "15rem" },
    aspectRatio: "1 / 1",
    overflow: "hidden",
    borderRadius: "50%",
    margin: "0 auto 1rem",
    border: darkMode
      ? "0.4rem solid rgba(255,255,255,0.2)"
      : "0.4rem solid rgba(105,102,14,0.4)",
    transition: "transform 0.3s ease",
    "&:hover": {
      transform: "scale(1.1)",
    },
  },

  name_social: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.75rem",
    mb: 1,
  },

  testimonial_text: {
    color: darkMode ? "#e0d98c" : "#A38B24",
    fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.2rem" },
    lineHeight: { xs: "1.6rem", md: "2rem" },
    maxHeight: { xs: "260px", md: "400px" },
    overflowY: "auto",
    px: { xs: 0, sm: 2 },
  },
});

export const getContactMeFormStyles = (darkMode) => ({
  section: {
    width: "100%",
    // padding: { xs: "0px 10px 80px 10px", sm: "0px 10px 80px 10px", md: "0px 30px 110px 30px"}, 
    py: { xs: 8, sm: 10, md: 14 },
    px: { xs: 2, sm: 4, md: 8 },
    display: "flex",
    justifyContent: "center",
  },

  card: {
    width: "100%",
    maxWidth: 900,
    background: darkMode
      ? "rgba(255,255,255,0.04)"
      : "rgba(0,0,0,0.03)",
    borderRadius: 4,
    p: { xs: 3, sm: 4, md: 6 },
    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
  },

  header: {
    textAlign: "center",
    mb: { xs: 4, sm: 5 },
  },

  subtitle: {
    color: darkMode ? "#90caf9" : "#a9746e",
  },

  title: {
    fontSize: { xs: "2rem", sm: "3rem" },
    mb: 2,
  },

  description: {
    color: darkMode ? "#ccc" : "#555",
    maxWidth: 600,
    mx: "auto",
    fontSize: { xs: "0.95rem", sm: "1rem" },
  },

  formGrid: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
    gap: 3,
  },

  fullWidthField: {
    mt: 3,
  },

  checkbox: {
    mt: 2,
    color: darkMode ? "#ccc" : "#444",
  },

  submitWrapper: {
    mt: 4,
    textAlign: "center",
  },

  submitBtn: {
    marginTop: { xs: "16px", md: "21px" },
    padding: { xs: "10px 20px", sm: "12px 24px", md: "14px 28px" },
    fontSize: { xs: "14px", sm: "16px", md: "18px" },
    fontWeight: 600,
    textTransform: "none",
    borderRadius: "6px",
    backgroundColor: darkMode ? "#90caf9" : "#a9746e",
    color: darkMode ? "#1a1a2e" : "#ffffff",
    boxShadow: darkMode
      ? "0 4px 12px rgba(144, 202, 249, 0.35)"
      : "0 4px 10px rgba(169, 116, 110, 0.35)",
    transition: "all 0.25s ease",
    "&:hover": {
      backgroundColor: darkMode ? "#64b5f6" : "#8b5e53",
      boxShadow: darkMode
        ? "0 6px 18px rgba(144, 202, 249, 0.5)"
        : "0 6px 16px rgba(139, 94, 83, 0.5)",
      transform: "translateY(-2px)",
    },
    "&:active": {
      transform: "translateY(0px)",
      boxShadow: "0 3px 8px rgba(0,0,0,0.25)",
    },
  },
});

export const getFooterStyles = (darkMode) => ({
  footer_root: {
    width: "100%",
    py: 4,
    px: { xs: 2, sm: 5, md: 10 },
    background: darkMode
      ? "#4c516d"
      : "rgba(236, 224, 209, 0.95)",
    color: darkMode ? "#ffffff" : "#5b4636",
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    alignItems: "center",
    justifyContent: "space-between",
    gap: 2,
    textAlign: { xs: "center", sm: "left" },
  },

  copyright: {
    fontSize: { xs: "0.9rem", sm: "1rem" },
    mb: { xs: 2, sm: 0 },
  },

  sections: {
    display: "flex",
    flexDirection: "row",
    gap: { xs: 1, sm: 3 },
    flexWrap: "wrap",
    justifyContent: { xs: "center", sm: "center" },
  },

  socialIcons: {
    display: "flex",
    alignItems: "center",
    gap: 2,
    mt: { xs: 2, sm: 0 },
    "& a": {
      color: darkMode ? "#0A66C2" : "#0A66C2",
      transition: "transform 0.2s ease",
      "&:hover": { transform: "scale(1.2)" },
    },
  },

  sectionButtons: {
    color: darkMode ? "#ffffff" : "#5b4636",
    "&:hover": {
        color: darkMode ? "#adcbe3" : "rgba(91, 70, 54, 0.55)",
        textShadow: darkMode
          ? "0 4px 10px rgba(0,0,0,0.8)"
          : "0 2px 5px rgba(0,0,0,0.4)",
        transform: darkMode
          ? "translateY(-3px) scale(1.02)"
          : "translateY(-2px)",
    },
    textTransform: "none",
    fontSize: { xs: "0.9rem", sm: "1rem" },
    fontWeight: 700
  }
});
