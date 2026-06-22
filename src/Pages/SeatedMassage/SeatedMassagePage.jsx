import Update from "../../Common/Update/Update";


export default function SeatedMassagePage() {
    const baseWhatsappNumber = "121212121212";
    const bookingMessage = "Hello, I would like to inquire about your Mobile Seated Massage service. I am interested in booking a session for my [Home / Office / Event]. Please let me know your current availability.";
    const whatsappUrl = `https://wa.me/${baseWhatsappNumber}?text=${encodeURIComponent(bookingMessage)}`;

    return (
        <main className="w-full relative antique-parchment-container text-stone-900 min-h-screen overflow-x-hidden pb-24">
            <Update />
            <div className="relative z-10">

                {/* =======================================================
            SECTION 1: HERO NARRATIVE & ASYMMETRIC PICTURE FRAME
           ======================================================= */}
                <section className="max-w-7xl mx-auto pt-5 pb-20 px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                        {/* Editorial Header Block */}
                        <div className="lg:col-span-6 space-y-6 z-20">
                            <span className="text-[11px] uppercase tracking-[0.5em] text-[#312417] font-bold block">
                                Mobile Practitioner
                            </span>
                            <h1 className="text-4xl sm:text-6xl font-serif font-light text-[#1a2d42] leading-[1.1] tracking-tight">
                                Fully Clothed. <br />
                                <span className="italic text-[#614d3a] font-light">Deep Relief.</span> <br />
                                Wherever You Are.
                            </h1>
                            <p className="text-stone-700 font-serif text-base md:text-lg max-w-xl leading-relaxed mt-4">
                                During a seated massage, you sit comfortably in a specially engineered ergonomic chair, fully clothed. I target high-tension hubs—your neck, shoulders, back, head, arms, and hands—dissolving structural fatigue without interrupting your day.
                            </p>
                        </div>

                        {/* Asymmetric Overlapping Image Composition */}
                        <div className="lg:col-span-6 relative h-[450px] sm:h-[550px] w-full mt-12 lg:mt-0">
                            {/* Primary Tall Frame */}
                            <div className="absolute top-0 right-4 w-2/3 aspect-[3/4] bg-stone-200 rounded-sm shadow-xl border border-[#856d56]/20 overflow-hidden z-10 transform hover:scale-[1.02] transition-transform duration-700">
                                <img
                                    src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80"
                                    alt="Ergonomic corporate seated upper back and shoulder massage treatment."
                                    className="w-full h-full object-cover filter brightness-[0.96] contrast-[1.01]"
                                />
                            </div>
                            {/* Secondary Landscape Frame (Overlapping Bottom Left) */}
                            <div className="absolute bottom-4 left-0 w-3/5 aspect-video bg-stone-300 rounded-sm shadow-2xl border border-white/40 overflow-hidden z-20 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                                <img
                                    src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
                                    alt="Relaxing workspace wellness massage therapy break."
                                    className="w-full h-full object-cover filter brightness-[0.93]"
                                />
                            </div>
                            {/* Abstract Border Accent */}
                            <div className="absolute top-12 left-12 w-1/2 h-2/3 border border-[#856d56]/10 rounded-sm pointer-events-none -z-10" />
                        </div>

                    </div>
                </section>

                {/* =======================================================
            SECTION 2: HOURLY INVESTMENT ARCHITECTURE (Floating Panel)
           ======================================================= */}
                <section className="max-w-5xl mx-auto px-4 py-12">
                    <div className="bg-white/50 backdrop-blur-md border border-[#856d56]/30 rounded-sm shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">

                        {/* Price Description Callout */}
                        <div className="p-8 md:p-12 md:col-span-7 space-y-4">
                            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#856d56] font-bold block">
                                Bespoke Booking Itinerary
                            </span>
                            <h2 className="text-2xl md:text-3xl font-serif font-light text-[#1a2d42]">
                                Flexible Mobile Retainer Rates
                            </h2>
                            <p className="text-stone-600 font-serif text-sm leading-relaxed">
                                I travel directly to your location equipped with a specialist therapy chair, linens, and targeted clinical techniques. Perfect for workplace blocks, wellness milestones, or intensive multi-person home recovery.
                            </p>
                        </div>

                        {/* Matrix Data Splitter */}
                        <div className="bg-[#1a2d42] text-white p-8 md:p-12 md:col-span-5 grid grid-cols-2 gap-6 relative text-center">
                            <div className="space-y-1 col-span-2 border-b border-white/10 pb-4">
                                <span className="text-[10px] uppercase font-mono tracking-widest text-[#dfcbb5]">Base Initial Engagement</span>
                                <div className="text-3xl font-serif font-light">Minimum 2 Hours</div>
                                <div className="text-2xl font-serif text-[#dfcbb5] font-semibold">£150</div>
                            </div>
                            <div className="space-y-1 pt-2">
                                <span className="text-[9px] uppercase font-mono tracking-widest text-stone-300">Each Extra Hour</span>
                                <div className="text-xl font-serif text-[#dfcbb5]">+£50</div>
                            </div>
                            <div className="space-y-1 pt-2 border-l border-white/10">
                                <span className="text-[9px] uppercase font-mono tracking-widest text-stone-300">Daily Threshold</span>
                                <div className="text-xl font-serif text-stone-100">Max 8 Hours</div>
                            </div>
                        </div>

                    </div>
                </section>

                {/* =======================================================
            SECTION 3: THREE-TIER ENVIRONMENTAL MATRIX (Alive Grid)
           ======================================================= */}
                <section className="max-w-7xl mx-auto px-4 md:px-8 py-24">

                    <div className="flex flex-col items-center text-center mb-20">
                        <span className="text-[11px] uppercase tracking-[0.45em] text-[#856d56] font-bold mb-3">
                            Versatile Settings
                        </span>
                        <h2 className="text-3xl md:text-5xl font-serif font-light tracking-wide text-[#1a2d42]">
                            Tailored Across Environments
                        </h2>
                        <div className="w-12 h-[1px] bg-[#856d56]/40 mt-4" />
                    </div>

                    <div className="space-y-32">

                        {/* Setting 1: Corporate/Office */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                            <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
                                <div className="flex items-center gap-2 text-[#856d56]">
                                    <span className="font-mono text-xs">01 //</span>
                                    <span className="text-xs uppercase font-mono tracking-widest font-bold">Corporate Wellness</span>
                                </div>
                                <h3 className="text-2xl md:text-3xl font-serif font-light text-[#1a2d42]">At the Office</h3>
                                <p className="text-stone-700 font-serif text-sm leading-relaxed">
                                    A high-impact strategy for companies providing exceptional wellness benefits to employees. Ideal for desk-bound workers, these highly targeted <strong>10 to 30-minute individual sessions</strong> fit seamlessly into the daily work schedule.
                                </p>
                                <p className="text-stone-600 font-serif text-xs italic">
                                    Alleviates prolonged sitting alignment strains, addresses neck and shoulder spasms, and boosts midday workplace productivity.
                                </p>
                            </div>

                            <div className="lg:col-span-7 order-1 lg:order-2 relative">
                                <div className="w-full aspect-[16/10] bg-stone-200 rounded-sm shadow-lg overflow-hidden border border-[#856d56]/20">
                                    <img
                                        src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80"
                                        alt="Corporate seated massage setup in modern conference space."
                                        className="w-full h-full object-cover filter brightness-[0.95]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Setting 2: Sports Events (Inverted, tilted visual rhythm) */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                            <div className="lg:col-span-7 relative">
                                <div className="w-full aspect-[4/3] max-w-lg mx-auto bg-stone-200 rounded-sm shadow-xl overflow-hidden transform lg:rotate-1 border border-[#856d56]/20">
                                    <img
                                        src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80"
                                        alt="Athletic quick recovery sports field therapy."
                                        className="w-full h-full object-cover filter contrast-[1.02]"
                                    />
                                </div>
                            </div>

                            <div className="lg:col-span-5 space-y-4">
                                <div className="flex items-center gap-2 text-[#856d56]">
                                    <span className="font-mono text-xs">02 //</span>
                                    <span className="text-xs uppercase font-mono tracking-widest font-bold">Athletic Recovery</span>
                                </div>
                                <h3 className="text-2xl md:text-3xl font-serif font-light text-[#1a2d42]">At Sports Events</h3>
                                <p className="text-stone-700 font-serif text-sm leading-relaxed">
                                    Engineered to assist high-exertion athletes in bouncing back rapidly. This rapid protocol directly reduces muscle soreness, flushes localized inflammation markers, breaks systemic tightness, and safely prepares muscle groups for upcoming events.
                                </p>
                            </div>
                        </div>

                        {/* Setting 3: Private Sanctuary (Asymmetric overlapping layout) */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                            <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
                                <div className="flex items-center gap-2 text-[#856d56]">
                                    <span className="font-mono text-xs">03 //</span>
                                    <span className="text-xs uppercase font-mono tracking-widest font-bold">Residential Luxury</span>
                                </div>
                                <h3 className="text-2xl md:text-3xl font-serif font-light text-[#1a2d42]">At Home & Hotels</h3>
                                <p className="text-stone-700 font-serif text-sm leading-relaxed">
                                    The ultimate luxury of receiving a professional somatic practitioner directly in the absolute privacy of your immediate residence or hotel room suite. No travel delays or post-massage logistics required.
                                </p>
                                <p className="text-stone-700 font-serif text-sm leading-relaxed">
                                    Whether unwinding from travel fatigue or correcting long-standing structural imbalances, these tailored bespoke routines balance deep somatic relaxation with targeted rehabilitation mechanics.
                                </p>
                            </div>

                            <div className="lg:col-span-7 order-1 lg:order-2 relative h-[380px] w-full">
                                <div className="absolute top-0 left-0 w-3/4 h-[90%] bg-stone-200 rounded-sm shadow-md overflow-hidden border border-[#856d56]/20">
                                    <img
                                        src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80"
                                        alt="Premium luxury hotel mobile therapy session."
                                        className="w-full h-full object-cover filter brightness-[0.94]"
                                    />
                                </div>
                                <div className="absolute bottom-0 right-0 w-1/2 h-[65%] bg-stone-300 rounded-sm shadow-2xl overflow-hidden border-2 border-white z-20 hidden sm:block">
                                    <img
                                        src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=600&q=80"
                                        alt="Clinical precision physical details."
                                        className="w-full h-full object-cover filter brightness-[0.97]"
                                    />
                                </div>
                            </div>
                        </div>

                    </div>
                </section>

                {/* =======================================================
            SECTION 4: SYSTEMIC PHYSIOLOGICAL BENEFITS MATRICES
           ======================================================= */}
                <section className="w-full bg-[#1a2d42]/5 border-t border-b border-[#856d56]/20 py-24 px-4 md:px-8">
                    <div className="max-w-6xl mx-auto">

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                            <div className="space-y-3">
                                <div className="w-8 h-[1px] bg-[#856d56]" />
                                <h4 className="text-xl font-serif font-normal text-[#1a2d42]">Stress Demolition</h4>
                                <p className="text-stone-700 font-serif text-sm leading-relaxed">
                                    In every chosen setting—whether home, open-air athletic track, or fast-paced office—seated bodywork works directly on the sympathetic nervous system to instantly alleviate cumulative sensory stress and trigger localized relaxation cascades.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <div className="w-8 h-[1px] bg-[#856d56]" />
                                <h4 className="text-xl font-serif font-normal text-[#1a2d42]">Postural Realignment</h4>
                                <p className="text-stone-700 font-serif text-sm leading-relaxed">
                                    Consistent targeted seated massage patterns safely reset severe muscular imbalances caused by long desk shifts, tech-neck tension, or repetitive physical performance overextension.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <div className="w-8 h-[1px] bg-[#856d56]" />
                                <h4 className="text-xl font-serif font-normal text-[#1a2d42]">Vascular Enrichment</h4>
                                <p className="text-stone-700 font-serif text-sm leading-relaxed">
                                    Optimizes arterial blood flow through constricted muscle matrices, quickly eliminating stiff ischemic blockages and improving cellular oxygen delivery.
                                </p>
                            </div>

                        </div>

                    </div>
                </section>

                {/* =======================================================
            SECTION 5: PRIMARY CALL TO ACTION (Mask 2 Urban Sprite Button)
           ======================================================= */}
                <section className="max-w-4xl mx-auto px-4 text-center pt-32 pb-12">
                    <div className="space-y-6">
                        <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#5e4731] font-bold block">
                            Instant Booking Coordination
                        </span>
                        <h3 className="text-3xl md:text-4xl font-serif font-light text-[#1a2d42]">
                            Bring Private Clinic Comfort Direct To You
                        </h3>
                        <p className="text-stone-800 font-serif text-sm max-w-xl mx-auto leading-relaxed">
                            Skip the travel completely. Secure your premium, customized mobile seated session across the Peninsula on your own schedule.
                        </p>

                        <div className="pt-6 flex justify-center">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/btn inline-flex items-center justify-between px-8 py-5 bg-[#1a2d42] text-white font-serif text-xs uppercase tracking-[0.25em] rounded-sm relative overflow-hidden transition-colors duration-0 hover:bg-black w-full sm:w-auto sm:min-w-[280px]"
                            >
                                {/* Mask 2 Canvas Layer */}
                                <div className="mask-urban-layer" />

                                <span className="relative z-10 transition-transform duration-500 group-hover/btn:translate-x-0.5 pointer-events-none text-white">
                                    Coordinate Mobile Route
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