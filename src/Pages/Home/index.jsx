import HeroSection from "./HeroSection";
import Skills from "./Skills";
import AboutMe from "./AboutMe";
import Portfolio from "./Portfolio";
import Testimonials from "./Testimonials";
import ContactMe from "./ContactMe";
import Footer from "./Footer"

const Home = () => {

    return (
    <div>
        <HeroSection /> 
        <Skills />
        <AboutMe />
        <Portfolio />
        <Testimonials />
        <ContactMe />
        <Footer />
    </div>)
}

export default Home;