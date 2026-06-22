import { useState } from "react";
import Update from "../../Common/Update/Update";

export default function ReviewsPage() {
    const [activeSlide, setActiveSlide] = useState(0);

    // 1. Textual Client Logs (The Monograph Carousel)
    const textReviews = [
        {
            id: "LOG-026A",
            quote: "Claudia possesses an intuitive understanding of structural kinetics. My severe lower back alignment issues and lumbar tension improved radically over just four sessions of clinical aromatherapy and targeted deep tissue treatments.",
            author: "Marcus Vance",
            metric: "94% Mobility Recovery",
            service: "Remedial Rehabilitation",
            duration: "6 Weeks Case Track"
        },
        {
            id: "LOG-026B",
            quote: "The absolute standard for modern luxury wellness. The deliberate integration of traditional cranial tension pathways with flawless modern sanitary protocols makes Purls entirely peerless in London.",
            author: "Helena Rostova",
            metric: "Cortisol Reduction Sign",
            service: "Aromatherapy & Indian Head Massage",
            duration: "Chronic Stress Focus"
        },
        {
            id: "LOG-026C",
            quote: "Every single movement pattern in my personal training setup was completely audited. No trendy fluff, no quick fixes—just exceptional, clinically sound programming backed by real kinesiology.",
            author: "Dr. Jonathan Thorne",
            metric: "12% Biomechanical Output Inc.",
            service: "1-on-1 Fitness Blueprint",
            duration: "3-Month Restructure"
        },
        {
            id: "LOG-026D",
            quote: "Her lash and brow work handles facial architecture with architectural precision. It doesn't look like an afterthought cosmetic add-on; it beautifully frames the natural symmetry of the eyes.",
            author: "Sienna Brooks",
            metric: "Symmetry Alignment Clear",
            service: "Cosmetic Architecture",
            duration: "Ongoing Aesthetic Routine"
        }
    ];

    // 2. Documentary Evidence Logs (The Image Exhibition)
    const imageReviews = [
        {
            img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80",
            title: "WhatsApp Thread Log",
            date: "May 2026",
            tag: "Post-op Recovery Update",
            aspect: "aspect-square"
        },
        {
            img: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=600&q=80",
            title: "Client SMS Message",
            date: "April 2026",
            tag: "Dermal Barrier Restructure",
            aspect: "aspect-[3/4]"
        },
        {
            img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80",
            title: "Corporate Email Correspondence",
            date: "March 2026",
            tag: "Lumbar Mobility Achievement",
            aspect: "aspect-[4/5]"
        },
        {
            img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80",
            title: "Direct Form Feedback Capture",
            date: "June 2026",
            tag: "Somatic Nervous Calibration",
            aspect: "aspect-square"
        },
        {
            img: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80",
            title: "Verified Private Platform Record",
            date: "Jan 2026",
            tag: "Cranial Tension Remediation",
            aspect: "aspect-[4/3]"
        },
        {
            img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&q=80",
            title: "Digital Survey Endorsement",
            date: "Feb 2026",
            tag: "Hypertrophic Movement Output",
            aspect: "aspect-[3/4]"
        }
    ];

    return (
        <main className="w-full relative text-stone-900 min-h-screen overflow-x-hidden pb-12">
            <Update />
            <div className="relative z-10">

                {/* =======================================================
            SECTION 1: HERO NARRATIVE ARCHIVE
           ======================================================= */}
                <section className="max-w-7xl mx-auto pt-5 pb-16 px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        <div className="lg:col-span-8 space-y-6">
                            <span className="text-[11px] uppercase tracking-[0.5em] text-[#533d28] font-bold block">
                                The Dossier
                            </span>
                            <h1 className="text-4xl sm:text-7xl font-serif font-light text-[#1a2d42] leading-[1.05] tracking-tight">
                                An Archive of <br />
                                <span className="italic text-[#4e3c2b] font-light">Patient Realities.</span>
                            </h1>
                            <p className="text-stone-700 font-serif text-base md:text-xl max-w-2xl leading-relaxed mt-4">
                                Wellness isn’t conceptual—it is empirical. Below is an unedited review catalogue consisting of encrypted medical feedback narratives, chat logs, and long-term client transcripts.
                            </p>
                        </div>

                        {/* Performance Metric Sidebar Panel */}
                        <div className="lg:col-span-4 border border-[#856d56]/20 bg-white/40 backdrop-blur-md p-6 rounded-sm space-y-4">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#241a11] block border-b border-[#856d56]/10 pb-2">
                                Practice Quantified
                            </span>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <h4 className="text-2xl font-serif font-light text-[#1a2d42]">98.4%</h4>
                                    <p className="text-[10px] font-mono text-stone-500 uppercase tracking-wider mt-0.5">Somatic Resolution</p>
                                </div>
                                <div>
                                    <h4 className="text-2xl font-serif font-light text-[#1a2d42]">480+</h4>
                                    <p className="text-[10px] font-mono text-stone-500 uppercase tracking-wider mt-0.5">Active Portfolios</p>
                                </div>
                                <div>
                                    <h4 className="text-2xl font-serif font-light text-[#1a2d42]">100%</h4>
                                    <p className="text-[10px] font-mono text-stone-500 uppercase tracking-wider mt-0.5">Verified Safe-Care</p>
                                </div>
                                <div>
                                    <h4 className="text-2xl font-serif font-light text-[#1a2d42]">14 Yrs</h4>
                                    <p className="text-[10px] font-mono text-stone-500 uppercase tracking-wider mt-0.5">Clinical Tracking</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =======================================================
            SECTION 2: EDITORIAL SLATE NARRATIVES (TEXT)
           ======================================================= */}
                <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
                    <div className="border-b border-[#856d56]/30 pb-4 mb-12 flex items-baseline justify-between">
                        <div>
                            <span className="text-xs font-mono text-[#241a11] uppercase tracking-[0.3em]">Phase I</span>
                            <h2 className="text-3xl font-serif font-light text-[#1a2d42] mt-0.5">Textual Monographs</h2>
                        </div>
                        <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest">
                            [ {activeSlide + 1} of {textReviews.length} Records ]
                        </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

                        {/* Left Navigational Dynamic Menu Controls */}
                        <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
                            <div className="space-y-3">
                                {textReviews.map((item, index) => (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveSlide(index)}
                                        className={`w-full text-left p-4 rounded-xs border transition-all duration-300 flex items-center justify-between group ${activeSlide === index
                                            ? "bg-[#1a2d42] border-transparent text-white shadow-xs"
                                            : "bg-white/30 backdrop-blur-xs border-[#856d56]/15 text-stone-800 hover:border-[#856d56]/50"
                                            }`}
                                    >
                                        <div>
                                            <span className={`block font-mono text-[9px] tracking-widest uppercase mb-0.5 ${activeSlide === index ? 'text-[#dfcbb5]' : 'text-stone-400'}`}>
                                                {item.id}
                                            </span>
                                            <h4 className="font-serif text-sm font-medium tracking-wide">
                                                {item.author}
                                            </h4>
                                        </div>
                                        <span className={`font-mono text-xs transition-transform duration-300 group-hover:translate-x-1 ${activeSlide === index ? 'text-[#dfcbb5]' : 'text-[#241a11]'}`}>
                                            →
                                        </span>
                                    </button>
                                ))}
                            </div>

                            <p className="text-[11px] font-mono text-stone-700 leading-relaxed max-w-xs pt-4 lg:pt-0">
                                * Each monogram correlates directly to certified therapeutic case treatments logged securely inside the client ledger.
                            </p>
                        </div>

                        {/* Right Giant Typographic Presentation Slate */}
                        <div className="lg:col-span-8 bg-white/50 backdrop-blur-md border border-[#856d56]/20 rounded-sm p-8 sm:p-14 flex flex-col justify-between relative shadow-xs min-h-[360px]">
                            {/* Massive subtle absolute quote watermark background */}
                            <div className="absolute right-10 top-4 text-stone-200/50 font-serif text-[14rem] select-none pointer-events-none leading-none">”</div>

                            <div className="space-y-4 relative z-10">
                                <span className="inline-block bg-[#856d56]/10 border border-[#856d56]/20 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-[#241a11]">
                                    {textReviews[activeSlide].service}
                                </span>
                                <p className="font-serif text-xl sm:text-2xl text-stone-800 italic leading-relaxed tracking-wide font-light">
                                    "{textReviews[activeSlide].quote}"
                                </p>
                            </div>

                            <div className="pt-8 mt-8 border-t border-stone-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end relative z-10">
                                <div>
                                    <h5 className="font-mono text-xs uppercase tracking-wider text-[#1a2d42] font-bold">
                                        {textReviews[activeSlide].author}
                                    </h5>
                                    <p className="font-serif text-[11px] text-stone-500 italic mt-0.5">
                                        Verified Signature Patient
                                    </p>
                                </div>
                                <div>
                                    <span className="block text-[9px] font-mono uppercase tracking-widest text-stone-400">Treatment Cycle</span>
                                    <span className="font-serif text-xs text-stone-700 font-medium">{textReviews[activeSlide].duration}</span>
                                </div>
                                <div className="sm:text-right">
                                    <span className="block text-[9px] font-mono uppercase tracking-widest text-stone-400">Metric Output</span>
                                    <span className="font-serif text-xs text-emerald-700 font-semibold">{textReviews[activeSlide].metric}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </section>

                {/* =======================================================
            SECTION 3: THE IMAGE COMPREHENSIVE ARCHIVE GRID
           ======================================================= */}
                <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 mt-8">

                    <div className="border-b border-[#856d56]/30 pb-4 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <span className="text-xs font-mono text-[#241a11] uppercase tracking-[0.3em]">Phase II</span>
                            <h2 className="text-3xl font-serif font-light text-[#1a2d42] mt-0.5">Visual Document Corroboration</h2>
                        </div>
                        <p className="text-xs text-stone-500 font-serif max-w-xs italic leading-relaxed">
                            Exhibition of messaging captures, text confirmations, and clinical check-in results.
                        </p>
                    </div>

                    {/* Asymmetric Multi-aspect Layout Grid */}
                    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                        {imageReviews.map((item, index) => (
                            <div
                                key={index}
                                className="break-inside-avoid bg-white/30 backdrop-blur-xs border border-stone-200/80 p-3 rounded-sm group hover:border-[#856d56]/40 transition-all duration-300 flex flex-col justify-between"
                            >
                                {/* Media frame with alternate sizes container spacing styling */}
                                <div className={`w-full ${item.aspect} bg-stone-100 relative overflow-hidden border border-stone-200/60 shadow-inner`}>
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.01] grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.02]"
                                    />

                                    {/* Glass tint element panel layers */}
                                    <div className="absolute inset-0 bg-[#1a2d42]/5 group-hover:bg-transparent transition-colors duration-300" />

                                    {/* Top Header Tagging Layout */}
                                    <div className="absolute top-3 right-3 bg-stone-900/80 backdrop-blur-xs py-0.5 px-2 rounded-xs border border-white/10">
                                        <span className="text-[8px] font-mono uppercase tracking-widest text-stone-200">
                                            Doc-ID 0{index + 82}
                                        </span>
                                    </div>

                                    {/* Bottom Meta Badge Identification Layout */}
                                    <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md border border-stone-200/80 py-1 px-2.5 rounded-xs">
                                        <span className="text-[9px] font-mono uppercase tracking-wider text-[#1a2d42] font-semibold">
                                            {item.tag}
                                        </span>
                                    </div>
                                </div>

                                {/* Meta details describing screenshot type elements */}
                                <div className="pt-4 px-1 flex items-center justify-between">
                                    <div>
                                        <h4 className="font-mono text-[11px] text-stone-800 uppercase tracking-wide font-bold">
                                            {item.title}
                                        </h4>
                                        <p className="font-serif text-[10px] text-stone-400 italic">
                                            Archived Asset Ledger • {item.date}
                                        </p>
                                    </div>
                                    <div className="w-7 h-7 rounded-full border border-stone-200/60 flex items-center justify-center text-stone-400 group-hover:text-[#241a11] group-hover:border-[#856d56]/30 transition-colors duration-300">
                                        <span className="text-[10px] font-mono font-bold">⊕</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* =======================================================
            SECTION 4: COMPLIANCE DISCLAIMER NOTICE
           ======================================================= */}
                <section className="max-w-3xl mx-auto px-4 py-12 text-center border-t border-[#856d56]/15 mt-12">
                    <p className="text-[12px] font-mono tracking-wider text-stone-900 uppercase max-w-xl mx-auto leading-relaxed">
                        Privacy Disclosure: All documented logs have been published with explicit digital authorizations from each respective client. Surnames have been modified in select logs to respect corporate privacy parameters.
                    </p>
                </section>

            </div>
        </main>
    );
}