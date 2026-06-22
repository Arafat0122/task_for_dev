import { Outlet } from "react-router-dom";
import Navbar from "../Common/Navbar/Navbar";
import Footer from "../Common/Footer/Footer";

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-[#111314]">
            {/* Navigation */}
            <Navbar />

            {/* Raw Old Paper Container */}
            <main className="flex-grow w-full antique-parchment-container relative">
                {/* 
                  REMOVED: fixed max-w-6xl, px-8, and py-7 from here.
                  Instead, we keep a clean relative box so child components 
                  can span 100% width and height cleanly when needed (like the Hero).
                */}
                <div className="w-full relative z-10 select-text">
                    <Outlet />
                </div>
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default Layout;