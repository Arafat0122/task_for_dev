import { Link } from "react-router-dom";

export default function Footer() {
    const whatsappUrl = "https://wa.me/121212121212?text=Hello%20Purls%2C%20I%20would%20like%20to%20enquire%20about%20booking%20a%20bespoke%20wellness%20consultation.";

    const linksLeft = [
        { name: "Home", path: "/" },
        { name: "Massage", path: "/massage-therapy" },
        { name: "Seated Massage", path: "/seated-massage" },
        { name: "Personal Training", path: "/fitness" },
        { name: "Beauty Packages", path: "/beauty-packages" }
    ];

    const linksRight = [
        { name: "Qualifications", path: "/qualifications" },
        { name: "References", path: "/references" },
        { name: "Contact Us", path: "/contact" }
    ];

    return (
        <footer
            className="w-full bg-transparent font-sans text-white select-none pt-16 pb-12 px-6 md:px-12 border-t border-[#bfa68a]/20"
            aria-label="Purls Brand Footer"
        >
            <div className="max-w-6xl mx-auto flex flex-col gap-12">

                {/* CORE FOOTER GRID - Responsive layout behavior */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">

                    {/* BRAND IDENTITY / CONNECT BLOCK */}
                    <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-4">
                        <Link to="/" className="w-fit block" aria-label="Purls Home">
                            <img
                                src="/Purls-Icon.png"
                                alt="Purls Logo"
                                className="h-10 md:h-14 w-auto object-contain brightness-100 object-left"
                            />
                        </Link>
                        <div className="flex flex-col gap-2 mt-1">
                            <a
                                href="mailto:claudia@purls-group.co.uk"
                                className="text-base font-bold text-white/90 hover:text-[#bfa68a] transition-colors duration-300 w-fit"
                            >
                                claudia@purls-group.co.uk
                            </a>
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-base font-bold text-white/90 hover:text-[#bfa68a] transition-colors duration-300 w-fit"
                            >
                                <span>WhatsApp:</span>
                                <span className="tracking-wide">+61 434 605 902</span>
                            </a>
                        </div>
                    </div>

                    {/* OPENING HOURS BLOCK */}
                    <div className="sm:col-span-1 lg:col-span-4 flex flex-col gap-3">
                        <span className="text-xs uppercase tracking-[0.2em] text-[#bfa68a] font-extrabold">
                            Opening Hours
                        </span>
                        <div className="flex flex-col gap-1 mt-1">
                            <p className="text-base font-extrabold text-white">
                                7 days a week
                            </p>
                            <p className="text-base font-bold text-white/80">
                                8am - 10pm
                            </p>
                            <p className="text-xs tracking-wide text-[#bfa68a]/90 font-bold italic mt-1">
                                Last appointment finishing at 10pm
                            </p>
                        </div>
                    </div>

                    {/* USEFUL LINKS COLUMN ARRAYS */}
                    <div className="sm:col-span-1 lg:col-span-4 flex flex-col gap-3">
                        <span className="text-xs uppercase tracking-[0.2em] text-[#bfa68a] font-extrabold">
                            Useful Links
                        </span>

                        <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-1">
                            {/* Left Link Stack */}
                            <div className="flex flex-col gap-2">
                                {linksLeft.map((link, idx) => (
                                    <Link
                                        key={idx}
                                        to={link.path}
                                        className="text-base font-bold text-white/80 hover:text-[#bfa68a] transition-colors duration-300 w-fit"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>

                            {/* Right Link Stack */}
                            <div className="flex flex-col gap-2">
                                {linksRight.map((link, idx) => (
                                    <Link
                                        key={idx}
                                        to={link.path}
                                        className="text-base font-bold text-white/80 hover:text-[#bfa68a] transition-colors duration-300 w-fit"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>

                {/* BOTTOM METADATA BAR */}
                <div className="border-t border-[#bfa68a]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs tracking-wider text-white/60 font-bold">
                    <p className="text-center sm:text-left">
                        Purls © Copyright 2026 | All rights reserved
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="hover:text-[#bfa68a] cursor-pointer transition-colors duration-300">Privacy Policy</span>
                        <span className="hover:text-[#bfa68a] cursor-pointer transition-colors duration-300">Terms of Service</span>
                    </div>
                </div>

            </div>
        </footer>
    );
}