import HeroSection from "./HeroSection";
import Skills from "./Skills";
import AboutMe from "./AboutMe";
import Portfolio from "./Portfolio";
import Testimonials from "./Testimonials";
import ContactMe from "./ContactMe";
import Footer from "./Footer"

const Home = ({ darkMode, navbarRef}) => {

    return (
    <div className="home_root" style={{ display: "flex", flexDirection: "column", gap: "40px", alignItems: "center", justifyContent: "center" }}>
        <HeroSection darkMode={darkMode} navbarRef={navbarRef} /> 
        <Skills darkMode={darkMode} />
        <AboutMe darkMode={darkMode} />
        <Portfolio darkMode={darkMode} />
        <Testimonials darkMode={darkMode} />
        <ContactMe darkMode={darkMode} />
        <Footer darkMode={darkMode} />
    </div>)
}

export default Home;