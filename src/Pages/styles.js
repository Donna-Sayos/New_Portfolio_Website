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
    m: 0,
    p: 0,
    "& li a": {
        textDecoration: "none",
        color: darkMode ? "#ffffff" : "#5b4636",
        fontSize: { xs: "14px", sm: "15px", md: "16px" },
        fontWeight: 600,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        lineHeight: "24px",
        cursor: "pointer",
        transition: "color 0.3s, text-shadow 0.3s, transform 0.2s",
        textShadow: darkMode
            ? "0 1px 3px rgba(0,0,0,0.5)"  // base subtle shadow
            : "0 1px 2px rgba(0,0,0,0.2)",
        "&:hover": {
            color: darkMode ? "#adcbe3" : "rgba(91, 70, 54, .55)",
            textShadow: darkMode
            ? "0 4px 10px rgba(0,0,0,0.8)"  // stronger shadow for lift
            : "0 2px 5px rgba(0,0,0,0.4)",
            transform: darkMode
            ? "translateY(-3px) scale(1.02)" // lift + subtle scale
            : "translateY(-2px)", 
        },
        "&.active": {
            color: darkMode ? "#f0c674" : "#a9746e",
            textShadow: darkMode
            ? "0 4px 12px rgba(240,198,116,0.9)"  // stronger active 3D effect
            : "0 2px 5px rgba(169,116,110,0.8)",
            transform: darkMode ? "translateY(-3px) scale(1.02)" : "translateY(-2px)",
        },
    },
  },
  navLogo: {
    height: "40px",
    width: "40px",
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
