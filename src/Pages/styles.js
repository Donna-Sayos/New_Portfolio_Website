export const getNavStyles = (darkMode) => ({
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: { xs: "10px 20px", sm: "12px 50px", md: "15px 85px" },
    background: darkMode
      ? "rgba(26, 26, 46, 0.95)"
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
    m: 0,
    p: 0,
    "& li a": {
      textDecoration: "none",
      color: darkMode ? "#ffffff" : "#5b4636", // brighter / warmer for light mode
      fontSize: { xs: "14px", sm: "15px", md: "16px" },
      fontWeight: 600, // bolder text
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      lineHeight: "24px",
      cursor: "pointer",
      transition: "color 0.3s, text-shadow 0.3s",
      textShadow: darkMode ? "0 0 2px rgba(255,255,255,0.5)" : "0 0 2px rgba(0,0,0,0.2)",
      "&:hover": {
        color: darkMode ? "#90caf9" : "#1976d2", // hover accent
        textShadow: "0 0 5px rgba(0,0,0,0.3)",
      },
      "&.active": {
        color: darkMode ? "#90caf9" : "#1976d2",
        textShadow: darkMode ? "0 0 5px rgba(144,202,249,0.6)" : "0 0 5px rgba(25,118,210,0.6)",
      },
    },
  },
  logo: {
    height: { xs: "30px", sm: "35px", md: "40px" },
  },
  hamburger: {
    display: { xs: "block", md: "none" },
    cursor: "pointer",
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
