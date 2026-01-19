import React, { useRef } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import { useThemeContext } from "./context/ThemeProvider";

import Navbar from "./Pages/Home/NavBar";
import Home from "./Pages/Home/index";

const App = () => {
  const navbarRef = useRef(null);

  const { darkMode } = useThemeContext();

  return (
    <div className="App_root">
      <Router>
        <Navbar darkMode={darkMode} ref={navbarRef} />
        <Routes>
          <Route path="/" element={<Home darkMode={darkMode} navbarRef={navbarRef} />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
