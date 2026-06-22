import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import TopUtilityBar from "./TopUtilityBar";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  
  const drawerRef = useRef(null);
  const headerRef = useRef(null);
  const utilityRef = useRef(null);

  const navLinks = [
    { path: "/", label: "Home", title: "Welcome to Purls - Bespoke Wellness & Personal Brand" },
    { path: "/massage-therapy", label: "Massage", title: "Professional Mobile Massage Therapy Services" },
    { path: "/fitness", label: "Fitness", title: "Personal Training and Mobility Rehabilitation" },
    { path: "/beauty-packages", label: "Beauty", title: "Customized Massage and Luxury Beauty Packages" },
    { path: "/seated-massage", label: "Seated", title: "Corporate and Sports Events Seated Massage" },
    { path: "/qualifications", label: "Qualifications", title: "My Professional Certifications and Qualifications" },
    { path: "/reviews", label: "References", title: "Client Reviews, References and Testimonials" },
    { path: "/blog", label: "Blog", title: "Wellness Insights Blog, YouTube and Podcast Links" },
    { path: "/charity", label: "Charity", title: "Supporting the Community - Local Charities" },
    { path: "/events", label: "Events", title: "Purls Runs and Open Water Swims - Free Weekly Events" },
  ];

  // Dynamic Scroll Snapping Script
  useEffect(() => {
    function handleScroll() {
      if (utilityRef.current) {
        // Measures the physical footprint of the top bar dynamically
        const utilityBarHeight = utilityRef.current.offsetHeight;
        if (window.scrollY > utilityBarHeight) {
          setIsPinned(true);
        } else {
          setIsPinned(false);
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run initial execution block once in case page mounts mid-scroll
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Click outside to close detection system targeting the slide-out sheet drawer specifically
  useEffect(() => {
    function handleClickOutside(event) {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const linkStyles = ({ isActive }) =>
    `relative py-1 transition-all duration-200 tracking-widest whitespace-nowrap block ${isActive
      ? "font-bold border-b-2 border-purls-blueDeep opacity-100 text-purls-blueDeep"
      : "font-medium opacity-80 hover:opacity-100 hover:text-purls-blueDeep text-obsidian"
    }`;

  return (
    <header ref={headerRef} className="w-full relative select-none">
      {/* STEP ONE: TOP UTILITY BAR (Wrapped to easily pull native offset height profiles) */}
      <div ref={utilityRef}>
        <TopUtilityBar />
      </div>

      {/* STEP TWO: FALLBACK SPACER BAR */}
      {/* When the main bar goes position:fixed, it leaves the layout flow. 
          This structural spacer block ensures your body content below doesn't abruptly jump upwards. */}
      {isPinned && <div className="w-full h-[61px] lg:h-[65px]" />}

      {/* STEP THREE: CONTROLLED MAIN NAVIGATION CONTAINER */}
      <div 
        className={`w-full bg-[#dfcbb5] border-b border-[#bfa68a]/40 shadow-sm transition-shadow duration-200 ${
          isPinned 
            ? "fixed top-0 left-0 z-40 backdrop-blur-md bg-opacity-95" 
            : "relative"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-0 lg:py-4 flex items-center justify-between">

          {/* PC Desktop View Navigation */}
          <nav className="hidden lg:block w-full" aria-label="Main Navigation Blueprint">
            <ul className="w-full flex items-center justify-center gap-x-5 xl:gap-x-8 text-[11px] xl:text-[13px] uppercase tracking-widest font-sans py-1">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink to={link.path} className={linkStyles} title={link.title}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Unified Mobile & Tablet View Trigger Bar */}
          <div className="flex lg:hidden w-full justify-between items-center py-1">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-obsidian/60">Menu</span>

            <button
              onClick={() => setIsOpen(true)}
              className="text-obsidian p-2 focus:outline-none rounded-md hover:bg-obsidian/5 transition-colors"
              aria-label="Open navigation drawer"
            >
              <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* STEP FOUR: FIXED RIGHT SIDE SLIDE-OUT DRAWER OVERLAY FRAMEWORK */}
      <div
        className={`fixed inset-0 bg-obsidian/40 backdrop-blur-sm z-50 transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          ref={drawerRef}
          className={`fixed top-0 right-0 h-full w-full max-w-xs sm:max-w-sm bg-[#dfcbb5] shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 ease-in-out transform ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#bfa68a]/30">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-obsidian/60">Navigation</span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-obsidian p-2 focus:outline-none rounded-md hover:bg-obsidian/5 transition-colors"
                aria-label="Close navigation drawer"
              >
                <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="font-sans mt-8">
              <ul className="flex flex-col space-y-4 text-xs uppercase tracking-widest font-semibold">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `block py-2.5 transition-all duration-200 ${
                          isActive
                            ? "text-purls-blueDeep font-bold border-l-2 border-purls-blueDeep pl-3 mix-blend-multiply"
                            : "text-obsidian opacity-80 pl-0 hover:pl-2"
                        }`
                      }
                      title={link.title}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="pt-4 border-t border-[#bfa68a]/20 text-[10px] uppercase tracking-widest text-obsidian/40 text-center font-sans">
            Bespoke Wellness © 2026
          </div>
        </div>
      </div>
    </header>
  );
}