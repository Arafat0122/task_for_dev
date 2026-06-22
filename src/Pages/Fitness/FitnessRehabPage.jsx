import Update from "../../Common/Update/Update";


export default function FitnessRehabPage() {
    const baseWhatsappNumber = "121212121212";
    const fitnessBookingMessage = "Hello, I am interested in booking your 11-Hour Fitness & Rehabilitation Package (£500) on the Manhood Peninsula. Could you please let me know your availability for the initial consultation?";
    const whatsappUrl = `https://wa.me/${baseWhatsappNumber}?text=${encodeURIComponent(fitnessBookingMessage)}`;

    return (
        <main className="w-full relative antique-parchment-container text-stone-900 min-h-screen overflow-x-hidden">
            <Update />
            <div className="relative z-10">

                {/* =======================================================
            SECTION 1: ASYMMETRICAL EDITORIAL HERO BREAKOUT
           ======================================================= */}
                <section className="max-w-7xl mx-auto pt-5 pb-32 px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                        {/* Column 1: Editorial Headline Hook */}
                        <div className="lg:col-span-7 space-y-6 z-20">
                            <span className="text-[11px] uppercase tracking-[0.5em] text-[#312417] font-bold block">
                                Biometric Training
                            </span>
                            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-light text-[#1a2d42] leading-[1.1] tracking-tight">
                                Rebuilding Strength <br />From a <span className="italic text-[#614d3a]">Neutral Spine.</span>
                            </h1>
                            <p className="text-stone-700 font-serif text-lg md:text-xl max-w-xl leading-relaxed italic pt-4">
                                Aligning the body is crucial for preventing injury, reducing pain, ensuring proper movement patterns, and restoring true posture.
                            </p>
                        </div>

                        {/* Column 2: Framed Floating Hero Image (Offset right and down) */}
                        <div className="lg:col-span-5 relative pt-8 lg:pt-0">
                            <div className="w-full aspect-[4/5] bg-stone-200 rounded-sm shadow-xl border border-[#856d56]/20 overflow-hidden relative transform lg:translate-y-12 lg:scale-105">
                                <img
                                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80"
                                    alt="Professional core stability and neutral spine corrective rehabilitation training."
                                    className="w-full h-full object-cover filter brightness-[0.95] contrast-[1.01]"
                                />
                                <div className="absolute inset-4 border border-white/10 pointer-events-none" />
                            </div>
                            {/* Backing decorative absolute border element behind image */}
                            <div className="absolute -inset-4 border border-[#856d56]/10 -z-10 rounded-sm pointer-events-none transform translate-x-6 translate-y-6 hidden lg:block" />
                        </div>

                    </div>
                </section>

                {/* =======================================================
            SECTION 2: TRANSACTIONAL PRICING BANNER
           ======================================================= */}
                <section className="max-w-4xl mx-auto px-4 pb-32">
                    <div className="border border-[#856d56]/30 bg-white/40 backdrop-blur-md p-8 rounded-sm text-center relative shadow-sm">
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#856d56] text-white text-[9px] font-mono uppercase tracking-[0.4em] px-4 py-1 rounded-xs">
                            Complete Treatment Package
                        </div>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-16">
                            <div className="text-center sm:text-right">
                                <div className="text-sm font-serif text-[#856d56] uppercase tracking-widest">Total Contact</div>
                                <div className="text-5xl font-serif font-light text-[#1a2d42] mt-1">11 Hours</div>
                            </div>
                            <div className="w-px h-12 bg-[#856d56]/30 hidden sm:block" />
                            <div className="text-center sm:text-left">
                                <div className="text-sm font-serif text-[#856d56] uppercase tracking-widest">Investment</div>
                                <div className="text-5xl font-serif font-medium text-[#1a2d42] mt-1">£500</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =======================================================
            SECTION 3: CLINICAL METHODOLOGY (Overlapping Content Layout)
           ======================================================= */}
                <section className="w-full py-16 px-4 md:px-8 max-w-6xl mx-auto bg-white/20 backdrop-blur-xs rounded-sm border border-[#856d56]/10 relative mb-32">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                        {/* Left Column: Left-hanging image */}
                        <div className="lg:col-span-5 order-2 lg:order-1 relative">
                            <div className="w-full aspect-[3/4] bg-stone-200 rounded-sm shadow-lg border border-[#856d56]/20 overflow-hidden transform lg:-translate-x-12">
                                <img
                                    src="https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80"
                                    alt="Anatomical biomechanics personal training adjustments."
                                    className="w-full h-full object-cover filter brightness-[0.96]"
                                />
                            </div>
                        </div>

                        {/* Right Column: In-depth clinical bio copy */}
                        <div className="lg:col-span-7 order-1 lg:order-2 space-y-6 lg:pl-6">
                            <h2 className="text-2xl md:text-4xl font-serif font-light text-[#1a2d42]">
                                Bespoke routines built entirely around your unique musculoskeletal profile.
                            </h2>
                            <div className="w-12 h-[1px] bg-[#856d56]/40" />
                            <p className="text-stone-700 font-serif leading-relaxed text-sm md:text-base">
                                I am a Personal Trainer who specialises in rehabilitation with my primary focus on promoting a neutral spine. This targeted structural focus helps you safely regain strength, mobility, and fundamental functionality through synchronized exercise metrics and stretches.
                            </p>
                            <p className="text-stone-700 font-serif leading-relaxed text-sm md:text-base">
                                Drawing explicitly on anatomy and biometrics to properly assess muscle imbalances, I address systemic issues directly through targeted exercises, corrective movement loops, and tailored programming designed around your physical abilities.
                            </p>
                        </div>

                    </div>
                </section>

                {/* =======================================================
            SECTION 4: TIMELINE PROGRESSION (The 10-Session Roadmap)
           ======================================================= */}
                <section className="max-w-6xl mx-auto px-4 pb-32">

                    {/* Section Header */}
                    <div className="text-center mb-20">
                        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#856d56] font-bold block mb-2">
                            Program Architecture
                        </span>
                        <h2 className="text-3xl md:text-5xl font-serif font-light text-[#1a2d42]">
                            The Curriculum Structure
                        </h2>
                        <div className="w-16 h-[1px] bg-[#856d56]/40 mx-auto mt-4" />
                    </div>

                    {/* Asymmetric Structural Blueprint Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">

                        {/* Block 1: Initial Intake (Spans 7 columns on desktop for strong focus) */}
                        <div className="md:col-span-7 bg-white/40 backdrop-blur-xs p-8 rounded-sm border border-[#856d56]/20 flex flex-col justify-between transition-all duration-300 hover:border-[#856d56]/40 group shadow-xs">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between border-b border-[#856d56]/10 pb-3">
                                    <span className="text-xs font-mono font-bold text-[#856d56] uppercase tracking-widest">Phase 01 / Intake</span>
                                    <span className="text-[11px] font-mono px-2 py-0.5 bg-[#1a2d42]/5 rounded-xs text-[#1a2d42]">Hours 01-02</span>
                                </div>
                                <h3 className="text-2xl font-serif font-light text-[#1a2d42] group-hover:text-[#856d56] transition-colors">
                                    Session 1: Initial Consultation & Diagnostics
                                </h3>
                                <p className="text-stone-700 font-serif text-base leading-relaxed">
                                    A comprehensive two-hour physical laboratory loop. We deep-dive into your detailed medical records, articulate baseline structural targets, and carry out clinical testing metrics covering primitive strength thresholds, systemic stamina, and physical flexibility ranges.
                                </p>
                            </div>
                            <div className="pt-6 text-xs italic text-stone-500 font-serif">Establishing the baseline framework.</div>
                        </div>

                        {/* Block 2: The Strategy Pivot (Spans 5 columns to create weight contrast) */}
                        <div className="md:col-span-5 bg-[#1a2d42]/5 p-8 rounded-sm border border-[#1a2d42]/10 flex flex-col justify-between transform md:translate-y-4 transition-all duration-300 hover:bg-[#1a2d42]/10">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between border-b border-[#1a2d42]/10 pb-3">
                                    <span className="text-xs font-mono font-bold text-[#856d56] uppercase tracking-widest">Phase 02 / Blueprint</span>
                                    <span className="text-[11px] font-mono px-2 py-0.5 bg-[#1a2d42]/10 rounded-xs text-[#1a2d42]">Hour 03</span>
                                </div>
                                <h3 className="text-xl font-serif font-normal text-[#1a2d42]">
                                    Session 2: Physical Analysis & Mapping
                                </h3>
                                <p className="text-stone-700 font-serif text-base leading-relaxed">
                                    Your baseline biometrics analysis is fully calculated and explained. Your customized one-hour movement programming initiates instantly based on the precise sensory data configurations collected during your diagnostics.
                                </p>
                            </div>
                        </div>

                        {/* Block 3: Continuous Adaptation (Spans 5 columns, pulled slightly up on desktop) */}
                        <div className="md:col-span-5 bg-white/20 backdrop-blur-xs p-8 rounded-sm border border-[#856d56]/10 flex flex-col justify-between md:-translate-y-4 transition-all duration-300 hover:border-[#856d56]/30">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between border-b border-[#856d56]/10 pb-3">
                                    <span className="text-xs font-mono font-bold text-[#856d56] uppercase tracking-widest">Phase 03 / Development</span>
                                    <span className="text-[11px] font-mono px-2 py-0.5 bg-[#1a2d42]/5 rounded-xs text-[#1a2d42]">Hours 04-10</span>
                                </div>
                                <h3 className="text-xl font-serif font-normal text-[#1a2d42]">
                                    Sessions 3 – 9: Adaptive Progression Blocks
                                </h3>
                                <p className="text-stone-700 font-serif text-base leading-relaxed">
                                    Seven dedicated one-hour exercise modules. Every routine is continuously progressed or regressed in real-time response to your neuromuscular feedback loops, keeping the workload highly functional yet micro-adjusted for joint protection.
                                </p>
                            </div>
                        </div>

                        {/* Block 4: The Outcome Assessment (Spans 7 columns to round out the matrix balance) */}
                        <div className="md:col-span-7 bg-white/40 backdrop-blur-xs p-8 rounded-sm border border-[#856d56]/20 flex flex-col justify-between transition-all duration-300 hover:border-[#856d56]/40 group shadow-xs">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between border-b border-[#856d56]/10 pb-3">
                                    <span className="text-xs font-mono font-bold text-[#856d56] uppercase tracking-widest">Phase 04 / Resolution</span>
                                    <span className="text-[11px] font-mono px-2 py-0.5 bg-[#1a2d42]/5 rounded-xs text-[#1a2d42]">Hour 11</span>
                                </div>
                                <h3 className="text-2xl font-serif font-light text-[#1a2d42] group-hover:text-[#856d56] transition-colors">
                                    Session 10: Comparative Metric Re-Testing
                                </h3>
                                <p className="text-stone-700 font-serif text-base leading-relaxed">
                                    A final one-hour diagnostic laboratory loop. We precisely re-measure your primitive parameters against your starting state to clearly map out your structural gains, postural alignment fixes, and systemic mobility updates.
                                </p>
                            </div>
                            <div className="pt-6 text-xs italic text-[#856d56] font-serif font-medium">Quantifiable data tracking your dynamic alignment.</div>
                        </div>

                    </div>
                </section>

                {/* =======================================================
            SECTION 5: PRIMARY CONVERSION TARGET (Mask 2 Button)
           ======================================================= */}
                <section className="max-w-4xl mx-auto px-4 text-center pb-32">
                    <div className="bg-[#1a2d42]/5 border border-[#856d56]/20 p-12 rounded-sm backdrop-blur-xs space-y-6">
                        <h3 className="text-2xl md:text-3xl font-serif font-light text-[#1a2d42]">
                            Ready to restore your baseline movement?
                        </h3>
                        <p className="text-stone-700 font-serif text-sm max-w-xl mx-auto leading-relaxed">
                            Secure your private rehabilitation itinerary on the Manhood Peninsula. Click below to start your direct enrollment alignment via WhatsApp.
                        </p>

                        <div className="pt-4 flex justify-center">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/btn inline-flex items-center justify-between px-8 py-5 bg-[#1a2d42] text-white font-serif text-xs uppercase tracking-[0.25em] rounded-sm relative overflow-hidden transition-colors duration-0 hover:bg-black w-full sm:w-auto sm:min-w-[280px]"
                            >
                                {/* Mask 2 Engine Canvas Hook Layer */}
                                <div className="mask-urban-layer" />

                                <span className="relative z-10 transition-transform duration-500 group-hover/btn:translate-x-0.5 pointer-events-none text-white">
                                    Initiate Intake Process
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