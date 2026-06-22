import Update from "../../Common/Update/Update";
import RitualsSection from "./RitualsSection";


export default function BeautyRitualsPage() {
    const baseWhatsappNumber = "121212121212";
    const bookingMessage = "Hello, I would like to book the Bespoke Two-Hour Beauty Ritual (£150). I want to customize my 2-hour window with my chosen treatments.";
    const whatsappUrl = `https://wa.me/${baseWhatsappNumber}?text=${encodeURIComponent(bookingMessage)}`;

    return (
        <main className="w-full relative text-stone-900 min-h-screen overflow-x-hidden pb-24">
            <Update />
            <div className="relative z-10">

                {/* =======================================================
            SECTION 1: HERO NARRATIVE (The Bespoke Custom Concept)
           ======================================================= */}
                <section className="max-w-7xl mx-auto pt-5 pb-20 px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                        {/* Left Content Column */}
                        <div className="lg:col-span-7 space-y-6 z-20">
                            <span className="text-[11px] uppercase tracking-[0.5em] text-[#312417] font-bold block">
                                The Beauty Atelier
                            </span>
                            <h1 className="text-4xl sm:text-6xl font-serif font-light text-[#1a2d42] leading-[1.1] tracking-tight">
                                Two Hours. <br />
                                Your Own <span className="italic text-[#614d3a] font-light">Custom Mix Ritual.</span>
                            </h1>
                            <p className="text-stone-700 font-serif text-base md:text-lg max-w-xl leading-relaxed mt-4">
                                True beauty care is personal. Instead of rigid, pre-packaged treatment sets, this experience gives you a <strong>Two-Hour Sanctuary Window</strong>. You mix, match, and curate your own combinations of clinical facials, luxury nail care, technical waxing, and targeted somatic bodywork.
                            </p>
                        </div>

                        {/* Asymmetric Floating Images Grid */}
                        <div className="lg:col-span-5 relative min-h-[400px] w-full mt-12 lg:mt-0">
                            <div className="absolute top-0 left-0 w-2/3 aspect-square bg-stone-100 rounded-sm overflow-hidden shadow-lg border border-[#856d56]/20 transform -rotate-3 hover:rotate-0 transition-all duration-700">
                                <img
                                    src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80"
                                    alt="Luxury essential oil and botanical skin formulation."
                                    className="w-full h-full object-cover filter brightness-[0.97]"
                                />
                            </div>
                            <div className="absolute -bottom-4 right-0 w-3/5 aspect-[4/5] bg-stone-200 rounded-sm overflow-hidden shadow-2xl border-2 border-white z-20 transform translate-x-4 hover:scale-105 transition-all duration-500">
                                <img
                                    src="https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=600&q=80"
                                    alt="Precision manicures and aesthetic grooming."
                                    className="w-full h-full object-cover filter brightness-[0.95]"
                                />
                            </div>
                        </div>

                    </div>
                </section>

                {/* =======================================================
            SECTION 2: TRANSACTIONAL MATRICES BARS
           ======================================================= */}
                <section className="max-w-4xl mx-auto px-4 pb-2">
                    <div className="border border-[#856d56]/30 bg-white/40 backdrop-blur-md p-6 rounded-sm text-center relative">
                        <div className="text-xs font-mono tracking-widest text-[#856d56] uppercase">The Ritual Framework</div>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-16 mt-2">
                            <div>
                                <span className="text-xs font-serif text-stone-500 uppercase block">Duration</span>
                                <span className="text-3xl font-serif text-[#1a2d42]">Two Full Hours</span>
                            </div>
                            <div className="w-px h-8 bg-[#856d56]/20 hidden sm:block" />
                            <div>
                                <span className="text-xs font-serif text-stone-500 uppercase block">Total Flat Rate</span>
                                <span className="text-4xl font-serif font-medium text-[#1a2d42]">£150</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =======================================================
            SECTION 3: THE MENU ARCHITECTURE (The Laboratories)
           ======================================================= */}
                <section>
                    <RitualsSection />
                </section>

                {/* =======================================================
            SECTION 4: ASYMMETRIC INSPIRATION STATEMENT BAND
           ======================================================= */}
                <section className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 pb-16 select-text">
                    {/* Container upgraded to bg-white/65 and backdrop-blur to isolate text cleanly from paper patterns */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center bg-white/10 backdrop-blur-sm p-6 sm:p-10 rounded-lg border border-[#654e37]/20 shadow-sm">

                        {/* Left Side: Refined Aspect Portrait Image Block */}
                        <div className="md:col-span-4 overflow-hidden rounded-xs aspect-video md:aspect-[3/4] bg-stone-200 shadow-xs border border-[#654e37]/10">
                            <img
                                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=500&q=80"
                                alt="Aesthetic grooming tools."
                                className="w-full h-full object-cover filter brightness-[0.93] contrast-[1.02]"
                            />
                        </div>

                        {/* Right Side: Editorial Contrast Layout */}
                        <div className="md:col-span-8 flex flex-col justify-between h-full space-y-6">
                            <div className="space-y-4">
                                {/* Ink-Deep Title */}
                                <h4 className="text-2xl sm:text-3xl font-serif font-medium text-[#111c24] tracking-tight">
                                    How to plan your appointment:
                                </h4>

                                {/* Boosted Body Copy (Minimum 12pt - 14pt scale) */}
                                <p className="text-base sm:text-[17px] text-[#2a2621] font-serif font-normal leading-relaxed tracking-wide">
                                    You can structure your two hours completely around your immediate physical goals. For instance: choose one deep 60-minute Facial, add a 30-minute Express Pedicure, and finish your session with two quick 15-minute facial waxing or brow adjustments.
                                </p>
                            </div>

                            {/* Structured Runtime Data Footer */}
                            <div className="border-t border-[#654e37]/30 pt-4 mt-2">
                                <p className="text-xs sm:text-[13px] font-mono font-bold text-[#5a3e26] uppercase tracking-wider leading-none">
                                    Total runtime: <span className="text-[#111c24]">120 minutes</span>.
                                    <br />
                                    Total value: <span className="text-[#111c24]">Fully bespoke</span>.
                                </p>
                            </div>
                        </div>

                    </div>
                </section>

                {/* =======================================================
            SECTION 5: PRIMARY CALL TO ACTION (Mask 2 Urban Sprite Button)
           ======================================================= */}
                <section className="max-w-4xl mx-auto px-4 text-center pb-12">
                    <div className="space-y-6">
                        <h3 className="text-3xl md:text-4xl font-serif font-semibold text-[#1a2d42]">
                            Submit Your Curation Formula
                        </h3>
                        <p className="text-stone-800 font-serif text-lg max-w-xl mx-auto leading-relaxed">
                            Click below to send over your treatment choices. Let's arrange a customized luxury wellness window on the Peninsula on your terms.
                        </p>

                        <div className="pt-6 flex justify-center">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/btn inline-flex items-center justify-between px-8 py-5 bg-[#1a2d42] text-white font-serif text-xs uppercase tracking-[0.25em] rounded-sm relative overflow-hidden transition-colors duration-0 hover:bg-black w-full sm:w-auto sm:min-w-[280px]"
                            >
                                {/* Mask 2 Engine Canvas Hook Layer */}
                                <div className="mask-urban-layer" />

                                <span className="relative z-10 transition-transform duration-500 group-hover/btn:translate-x-0.5 pointer-events-none text-white">
                                    Send Ritual Curations
                                </span>

                                <div className="relative z-10 flex items-center justify-center pointer-events-none text-white">
                                    <svg
                                        className="w-4 h-4 transform transition-transform duration-500 ease-out group-hover/btn:translate-x-1"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </div>
                            </a>
                        </div>
                    </div>
                </section>

            </div>
        </main>
    );
}