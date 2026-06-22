import About from "./About/About";
import CoverageArea from "./CoverageArea/CoverageArea";
import Hero from "./Hero/Hero";
import HomeBookingCTA from "./HomeBookingCTA/HomeBookingCTA";
import Services from "./Services/Services";


const Home = () => {
    return (
        <div>
            <Hero />
            <About />
            <Services />
            <CoverageArea />
            <HomeBookingCTA />
        </div>
    );
};

export default Home;