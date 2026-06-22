

export default function RitualsSection() {
    return (
        // Redesigned with higher-contrast, ink-inspired charcoal tones
        // utilizes bg-white/45 and backdrop-blur-sm on card planes to separate text from background fibers for flawless readability
        <section className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-24 select-text">
            <div className="space-y-16">

                {/* =======================================================
            TIER 1: THE 60-MINUTE ANCHORS (ink-deep charcoal typography)
           ======================================================= */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start border-t border-[#654e37]/30 pt-10">

                    {/* Time Marker Column (deep #111c24 for ink-like presence) */}
                    <div className="lg:col-span-3 flex lg:flex-col justify-between items-baseline lg:items-start lg:space-y-2 sticky top-24">
                        <div className="flex items-baseline gap-2.5">
                            <span className="font-serif text-6xl sm:text-7xl font-light tracking-tighter text-[#111c24]">60</span>
                            <span className="font-serif text-2xl italic text-[#5a3e26]">min</span>
                        </div>
                        <div>
                            <h3 className="font-serif text-xl text-[#111c24] font-medium tracking-tight">Rituals</h3>
                            <p className="text-[11px] font-mono text-[#5a3e26] font-bold uppercase tracking-widest mt-1">Deep Structural & Skin Care</p>
                        </div>
                        <span className="hidden lg:inline-block bg-[#111c24] text-[#fbf9f6] text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-xs mt-8">
                            Option A: Choose One
                        </span>
                    </div>

                    {/* Treatment Content Lists (increased leading-relaxed and tracking-wide) */}
                    <div className="lg:col-span-9 space-y-4 w-full">
                        <div className="lg:hidden bg-[#111c24] text-[#fbf9f6] text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-xs inline-block mb-3">
                            Option A: Choose One
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="p-6 bg-white/60 backdrop-blur-xs border border-[#654e37]/20 rounded-xs hover:border-[#5a3e26]/60 hover:bg-white/70 transition-all duration-300 group pl-7 border-l-2 border-l-[#654e37]/40 hover:border-l-[#5a3e26] shadow-sm">
                                <h4 className="font-serif text-[16px] text-[#111c24] group-hover:text-[#5a3e26] transition-colors font-semibold">Aesthetic Facials</h4>
                                <p className="text-base text-[#2a2621] font-serif font-normal leading-relaxed tracking-wide mt-2">
                                    Custom profiles addressing anti-ageing targeted care, acne defense, sensitive systems, or male complexion requirements.
                                </p>
                            </div>

                            <div className="p-6 bg-white/60 backdrop-blur-xs border border-[#654e37]/20 rounded-xs hover:border-[#5a3e26]/60 hover:bg-white/70 transition-all duration-300 group pl-7 border-l-2 border-l-[#654e37]/40 hover:border-l-[#5a3e26] shadow-sm">
                                <h4 className="font-serif text-[16px] text-[#111c24] group-hover:text-[#5a3e26] transition-colors font-semibold">Luxury Manicure</h4>
                                <p className="text-base text-[#2a2621] font-serif font-normal leading-relaxed tracking-wide mt-2">
                                    Essential oil warm water hand bath, arm exfoliation, specialized muscle massage, cuticle trim, edge file, base coat, pristine color enamel, top shield, and nutrient nail oil.
                                </p>
                            </div>

                            <div className="p-6 bg-white/60 backdrop-blur-xs border border-[#654e37]/20 rounded-xs hover:border-[#5a3e26]/60 hover:bg-white/70 transition-all duration-300 group pl-7 border-l-2 border-l-[#654e37]/40 hover:border-l-[#5a3e26] shadow-sm">
                                <h4 className="font-serif text-[16px] text-[#111c24] group-hover:text-[#5a3e26] transition-colors font-semibold">Luxury Pedicure</h4>
                                <p className="text-base text-[#2a2621] font-serif font-normal leading-relaxed tracking-wide mt-2">
                                    Essential oil warm water foot bath, leg structural exfoliation, deep leg massage, cuticle trim, shape/file, base coat, color enamel, top shield, and nutrient nail oil.
                                </p>
                            </div>

                            <div className="p-6 bg-white/60 backdrop-blur-xs border border-[#654e37]/20 rounded-xs pl-7 border-l-2 border-l-[#654e37]/40 hover:border-[#111c24]/40 hover:bg-white/70 transition-all duration-300 shadow-sm">
                                <h4 className="font-serif text-[16px] text-[#111c24] font-semibold mb-3">Advanced Massage Suites</h4>
                                <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[#111c24] font-bold">
                                    {["Remedial", "Deep Tissue", "Sports/PNF", "Lymphatic", "Aromatherapy Hot Stones", "Pregnancy", "Indian Head", "Thai", "Seated", "Palliative Care"].map((t) => (
                                        <span key={t} className="bg-white/80 px-2.5 py-1 border border-[#654e37]/30 rounded-xs">{t}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* =======================================================
            TIER 2: THE 30-MINUTE MODULES
           ======================================================= */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start border-t border-[#654e37]/30 pt-10">

                    {/* Time Marker Column */}
                    <div className="lg:col-span-3 flex lg:flex-col justify-between items-baseline lg:items-start lg:space-y-2 sticky top-24">
                        <div className="flex items-baseline gap-2.5">
                            <span className="font-serif text-6xl sm:text-7xl font-light tracking-tighter text-[#111c24]">30</span>
                            <span className="font-serif text-2xl italic text-[#5a3e26]">min</span>
                        </div>
                        <div>
                            <h3 className="font-serif text-xl text-[#111c24] font-medium tracking-tight">Modules</h3>
                            <p className="text-[11px] font-mono text-[#5a3e26] font-bold uppercase tracking-widest mt-1">Focused Grooming & Release</p>
                        </div>
                        <span className="hidden lg:inline-block bg-[#5a3e26] text-[#fbf9f6] text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-xs mt-8">
                            Option B: Choose One
                        </span>
                    </div>

                    {/* Treatment Content Lists */}
                    <div className="lg:col-span-9 space-y-4 w-full">
                        <div className="lg:hidden bg-[#5a3e26] text-[#fbf9f6] text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-xs inline-block mb-3">
                            Option B: Choose One
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="p-6 bg-white/60 backdrop-blur-xs border border-[#654e37]/20 rounded-xs hover:border-[#5a3e26]/60 hover:bg-white/70 transition-all duration-300 group pl-7 border-l-2 border-l-[#654e37]/40 hover:border-l-[#5a3e26] shadow-sm">
                                <h4 className="font-serif text-[16px] text-[#111c24] group-hover:text-[#5a3e26] transition-colors font-semibold">Express Manicure</h4>
                                <p className="text-base text-[#2a2621] font-serif font-normal leading-relaxed tracking-wide mt-2">
                                    Essential oil hand bath, complete cuticle loop, nail trim, precision file, base coat, color enamel, and top protection layers.
                                </p>
                            </div>

                            <div className="p-6 bg-white/60 backdrop-blur-xs border border-[#654e37]/20 rounded-xs hover:border-[#5a3e26]/60 hover:bg-white/70 transition-all duration-300 group pl-7 border-l-2 border-l-[#654e37]/40 hover:border-l-[#5a3e26] shadow-sm">
                                <h4 className="font-serif text-[16px] text-[#111c24] group-hover:text-[#5a3e26] transition-colors font-semibold">Express Pedicure</h4>
                                <p className="text-base text-[#2a2621] font-serif font-normal leading-relaxed tracking-wide mt-2">
                                    Essential oil foot bath, specialized cuticle loop, nail trim, shape/file, base coat, color enamel, and top protection layers.
                                </p>
                            </div>

                            <div className="p-6 bg-white/60 backdrop-blur-xs border border-[#654e37]/20 rounded-xs hover:border-[#5a3e26]/60 hover:bg-white/70 transition-all duration-300 group pl-7 border-l-2 border-l-[#654e37]/40 hover:border-l-[#5a3e26] shadow-sm">
                                <h4 className="font-serif text-[16px] text-[#111c24] group-hover:text-[#5a3e26] transition-colors font-semibold">Targeted Bodywork Breaks</h4>
                                <p className="text-base text-[#2a2621] font-serif font-normal leading-relaxed tracking-wide mt-2">
                                    Choose between a concentrated 30-minute <em>Indian Head Massage</em> or a high-tension zone <em>Seated Massage</em> protocol.
                                </p>
                            </div>

                            <div className="p-6 bg-[#111c24]/5 border border-[#111c24]/10 rounded-xs pl-7 border-l-2 border-l-[#111c24]/40 shadow-sm">
                                <h4 className="font-serif text-[16px] text-[#111c24] font-semibold mb-3">Anatomical Waxing Blocks</h4>
                                <div className="grid grid-cols-2 gap-2 font-mono text-[11px] text-[#2a2621] font-bold">
                                    {["Full Leg Waxing", "Full Arm Waxing", "Male Chest Plan", "Male Back Matrix", "Male Buttocks", "Female Bikini Line"].map((w) => (
                                        <span key={w} className="bg-white/80 p-2 border border-[#654e37]/20 rounded-xs text-center">{w}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* =======================================================
            TIER 3: THE 15-MINUTE ACCENTS
           ======================================================= */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start border-t border-[#654e37]/30 pt-10">

                    {/* Time Marker Column */}
                    <div className="lg:col-span-3 flex lg:flex-col justify-between items-baseline lg:items-start lg:space-y-2 sticky top-24">
                        <div className="flex items-baseline gap-2.5">
                            <span className="font-serif text-6xl sm:text-7xl font-light tracking-tighter text-[#111c24]">15</span>
                            <span className="font-serif text-2xl italic text-[#5a3e26]">min</span>
                        </div>
                        <div>
                            <h3 className="font-serif text-xl text-[#111c24] font-medium tracking-tight">Accents</h3>
                            <p className="text-[11px] font-mono text-[#5a3e26] font-bold uppercase tracking-widest mt-1">High-Precision Fine Tuning</p>
                        </div>
                        <span className="hidden lg:inline-block bg-[#111c24] text-[#fbf9f6] text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-xs mt-8">
                            Option C: Choose Two
                        </span>
                    </div>

                    {/* Treatment Content Lists */}
                    <div className="lg:col-span-9 space-y-4 w-full">
                        <div className="lg:hidden bg-[#111c24] text-[#fbf9f6] text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-xs inline-block mb-3">
                            Option C: Choose Two
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="p-6 bg-white/60 backdrop-blur-xs border border-[#654e37]/20 rounded-xs pl-7 border-l-2 border-l-[#654e37]/40 shadow-sm">
                                <h4 className="font-serif text-[16px] text-[#111c24] font-semibold">Tinting & Frame Geometry</h4>
                                <div className="mt-3 space-y-1.5 font-mono text-[11.5px] text-[#5a3e26] font-bold tracking-wide">
                                    <div>• Eyelash Tinting</div>
                                    <div>• Eyebrow Tinting</div>
                                    <div>• Eyebrow Shape / Line Maintenance</div>
                                </div>
                            </div>

                            <div className="p-6 bg-white/60 backdrop-blur-xs border border-[#654e37]/20 rounded-xs pl-7 border-l-2 border-l-[#654e37]/40 shadow-sm">
                                <h4 className="font-serif text-[16px] text-[#111c24] font-semibold">Express Polish Swaps</h4>
                                <p className="text-base text-[#2a2621] font-serif font-normal leading-relaxed tracking-wide mt-2">
                                    Manicure or Pedicure base coat, enamel tracking color, and protective top sealant coat only.
                                </p>
                            </div>

                            <div className="p-6 bg-white/60 backdrop-blur-xs border border-[#654e37]/20 rounded-xs pl-7 border-l-2 border-l-[#654e37]/40 shadow-sm">
                                <h4 className="font-serif text-[16px] text-[#111c24] font-semibold mb-3">Micro Waxing Modules</h4>
                                <div className="flex flex-wrap gap-2.5 font-mono text-[11px] font-bold">
                                    {["Half Leg", "Half Arm", "Waxing (Nasal/Lip/Chin)", "Male (Nasal/Ears)"].map((mw) => (
                                        <span key={mw} className="bg-white/80 border border-[#654e37]/20 px-2.5 py-1 rounded-xs text-[#2a2621]">{mw}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="p-6 bg-white/60 backdrop-blur-xs border border-[#654e37]/20 rounded-xs pl-7 border-l-2 border-l-[#654e37]/40 shadow-sm">
                                <h4 className="font-serif text-[16px] text-[#111c24] font-semibold">Micro Somatic Triggers</h4>
                                <p className="text-base text-[#2a2621] font-serif font-normal leading-relaxed tracking-wide mt-2">
                                    Quick 15-minute structural re-sets via Indian Head Massage or ergonomic Seated Chair techniques.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}