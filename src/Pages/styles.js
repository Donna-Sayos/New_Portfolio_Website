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
        color: darkMode ? "#99b9d6" : "#8b5e4c", // similar to hover but slightly stronger / more solid
        textShadow: darkMode
          ? "0 5px 12px rgba(0,0,0,0.9)" // lift effect stronger than hover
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
    marginLeft: { xs: "auto", md: 0 }, // pushes it to the right on small screens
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
    border: `1px solid ${darkMode ? "#90caf9" : "#a9746e"}`, // earthy brown for light mode
    color: darkMode ? "#90caf9" : "#a9746e",
    padding: { xs: "6px 12px", sm: "7px 14px", md: "8px 16px" },
    borderRadius: "4px",
    fontWeight: 600,
    fontSize: { xs: "12px", sm: "14px", md: "16px" },
    cursor: "pointer",
    "&:hover": {
        backgroundColor: darkMode ? "#90caf9" : "#8b5e53", // darker earthy hover
        color: "#fff",
    },  
 },
});

export const getHeroSectionStyles = (darkMode, imgSpin) => ({
  hero_section: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    padding: { xs: "0px 20px 80px", sm: "0px 50px 80px", md: "0px 85px 110px" },
    alignItems: "center",
    justifyContent: "space-between",
    gap: { xs: "20px", md: "32px" }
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
    width: "100%",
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
  },

  skill_titles_wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "5px",
  },

  skill_container: {
    display: "grid",
    gridTemplateRows: "1fr 1fr",
    gap: { xs: "2rem", sm: "2.5rem", md: "3rem" },
    justifyContent: "center",
    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr" },
  },

  skill_card: {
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
    padding: { xs: "0.6rem 1rem 1rem", sm: "1.5rem 3rem 1rem", md: "2.4rem 5rem 1rem" },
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
    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr" },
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
    color: darkMode ? "#cfcf3f" : "#69660E",
    fontSize: { xs: "1rem", sm: "1.3rem", md: "1.5rem" },
    textAlign: "center",
    position: "relative",
    top: { xs: "5%", sm: "10%", md: "5%" },
    left: { xs: "0%", sm: "10%", md: "0%" },
  },

  sub2_: {
    fontSize: { xs: "1.8rem", sm: "2.5rem", md: "3.5rem" },
    textAlign: "center",
    position: "relative",
    top: { xs: "5%", sm: "10%", md: "6%" },
    left: { xs: "0%", sm: "10%", md: "0%" },
  },
});

