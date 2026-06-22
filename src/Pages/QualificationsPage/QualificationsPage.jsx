import Update from "../../Common/Update/Update";


export default function QualificationsPage() {

    // 1. Massage Certifications Data
    const massageCerts = [
        { title: "Diploma of Remedial Massage", subtitle: "Clinical Assessment, Rehabilitation & Somatic Science", img: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=600&q=80" },
        { title: "Diploma of Clinical Aromatherapy", subtitle: "Botanical Biochemistry & Organic Volatile Chemistry", img: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=600&q=80" },
        { title: "Diploma of Indian Head Massage", subtitle: "Cranial Tension Pathways & Ayurvedic Points", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80" },
        { title: "Certificate Four Massage Therapy", subtitle: "Anatomical Systems & Soft Tissue Fundamentals", img: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80" }
    ];

    // 2. Fitness Certifications Data
    const fitnessCerts = [
        { title: "Certificate Four Personal Trainer", subtitle: "Advanced Kinesiology & Biomechanical Programming", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80" },
        { title: "Certificate Three in Fitness", subtitle: "Structural Health Screening & Gym Instruction", img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80" },
        { title: "Certificate Two in Fitness Instructing", subtitle: "Group Aerobic Foundations & Movement Safety", img: "https://images.unsplash.com/photo-1518622358385-8ea7d0794bf6?auto=format&fit=crop&w=600&q=80" },
        { title: "Spin Instructor", subtitle: "High-Intensity Indoor Cycling Cadence & Thresholds", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80" },
        { title: "Power Plates Instructor", subtitle: "Whole-Body Acceleration Vibration Training Mechanics", img: "https://images.unsplash.com/photo-1594882645126-14020914d58d?auto=format&fit=crop&w=600&q=80" }
    ];

    // 3. Beauty Certifications Data
    const beautyCerts = [
        { title: "Level Two NVQ Diploma in Beauty Therapy", subtitle: "National Vocational Standard Core Qualification", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80" },
        { title: "Facial Treatment Endorsement", subtitle: "Dermal Cleansing, Extraction & Complexion Mapping", img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80" },
        { title: "Manicure & SPA Manicure", subtitle: "Aesthetic Hand Wellness, Exfoliation & Polish Systems", img: "https://images.unsplash.com/photo-1604654894610-df490651e56c?auto=format&fit=crop&w=600&q=80" },
        { title: "Pedicure & SPA Pedicure", subtitle: "Advanced Foot Baths, Callus Removals & Thermal Wraps", img: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c9?auto=format&fit=crop&w=600&q=80" },
        { title: "Lash & Brow Treatment", subtitle: "Precision Arch Architecture & Chemical Lash Tinting", img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80" },
        { title: "Make-up Application", subtitle: "Editorial Color Analysis, Sculpting & Lighting Finishes", img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80" }
    ];

    // 4. First Aid and Compliance Data with Image Elements
    const safetyCerts = [
        { year: "2016", title: "Provide CPR", badge: "HLTAID001", img: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=600&q=80" },
        { year: "2016", title: "First Aid Certificate", badge: "HLTAID003", img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=600&q=80" },
        { year: "2017", title: "Bronze Medallion", badge: "SLSA", img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80" },
        { year: "2018", title: "First Aid Certificate", badge: "Recertification", img: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80" },
        { year: "2020", title: "First Aid Certificate", badge: "Recertification", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80" },
        { year: "2021", title: "First Aid Certificate", badge: "Recertification", img: "https://images.unsplash.com/photo-1582718569369-679997507115?auto=format&fit=crop&w=600&q=80" },
        { year: "2023", title: "Mable Infection Control Certificate", badge: "Clinical Protocol", img: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=600&q=80", highlight: true },
    ];

    return (
        <main className="w-full relative text-stone-900 min-h-screen overflow-x-hidden pb-12">
            <Update />
            <div className="relative z-10">

                {/* =======================================================
            SECTION 1: HERO NARRATIVE
           ======================================================= */}
                <section className="max-w-7xl mx-auto pt-5 pb-20 px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-7 space-y-6 z-20">
                            <span className="text-[11px] uppercase tracking-[0.5em] text-[#583f27] font-bold block">
                                Accredited Expertise
                            </span>
                            <h1 className="text-4xl sm:text-6xl font-serif font-light text-[#1a2d42] leading-[1.1] tracking-tight">
                                Validated Care. <br />
                                <span className="italic text-[#584634] font-light">Clinical Foundation.</span>
                            </h1>
                            <p className="text-stone-700 font-serif text-base md:text-lg max-w-xl leading-relaxed mt-4">
                                Behind every bespoke therapy session is a rigorous blueprint of formal health, fitness, and anatomical education. These credentials represent decades of clinical verification, continuous development, and safety protocols.
                            </p>
                        </div>

                        <div className="lg:col-span-5 relative min-h-[350px] w-full mt-8 lg:mt-0">
                            <div className="absolute top-0 right-4 w-5/6 aspect-[4/3] bg-white/40 backdrop-blur-md rounded-sm shadow-xl border border-[#856d56]/20 p-8 flex flex-col justify-between transform rotate-1">
                                <div className="space-y-2">
                                    <div className="w-8 h-[1px] bg-[#856d56]" />
                                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#5e3f23] block">Practitioner Note</span>
                                    <p className="text-stone-800 font-serif text-sm italic leading-relaxed">
                                        "Anatomy, biometrics, and physiological safety are integrated into every treatment, ensuring your rehabilitation plan is fully insured and expertly managed."
                                    </p>
                                </div>
                                <div className="text-right text-[10px] font-mono uppercase tracking-wider text-stone-500">
                                    — Purls Private Practice
                                </div>
                            </div>
                            <div className="absolute -bottom-4 left-4 w-2/3 h-1/2 border border-[#856d56]/10 rounded-sm -z-10 pointer-events-none" />
                        </div>
                    </div>
                </section>

                {/* =======================================================
            SECTION 2: CERTIFICATE IMAGE ASYMMETRIC GALLERY
           ======================================================= */}

                {/* CATEGORY 1: MASSAGE PORTFOLIO (4-Column Clean Grid) */}
                <section className="max-w-7xl mx-auto px-4 md:px-8 pb-12">
                    <div className="border-b border-[#856d56]/30 pb-4 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                        <div>
                            <span className="text-xs font-mono text-[#5e3f23] uppercase tracking-[0.3em]">Division 01</span>
                            <h2 className="text-3xl font-serif font-light text-[#1a2d42] mt-1">Massage Therapy Accreditations</h2>
                        </div>
                        <span className="text-[10px] font-mono text-stone-800 uppercase tracking-widest">[ 4 Valid Certificates ]</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {massageCerts.map((cert, index) => (
                            <div key={index} className="bg-white/40 backdrop-blur-xs border border-[#856d56]/15 rounded-sm overflow-hidden group shadow-xs hover:shadow-md transition-all duration-300">
                                <div className="w-full aspect-[4/3] bg-stone-100 relative overflow-hidden border-b border-stone-200/60">
                                    <img
                                        src={cert.img}
                                        alt={cert.title}
                                        className="w-full h-full object-cover filter brightness-[0.97] contrast-[1.01] transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-[#1a2d42]/5 group-hover:bg-transparent transition-colors duration-300" />
                                </div>
                                <div className="p-5 space-y-1">
                                    <h3 className="font-serif text-base text-[#1a2d42] leading-snug font-medium group-hover:text-[#5e3f23] transition-colors duration-300">
                                        {cert.title}
                                    </h3>
                                    <p className="font-serif text-xs text-stone-500 leading-relaxed">
                                        {cert.subtitle}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CATEGORY 2: FITNESS PORTFOLIO (Alternating Multi-Row Pattern) */}
                <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-[#856d56]/10">
                    <div className="border-b border-[#856d56]/30 pb-4 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                        <div>
                            <span className="text-xs font-mono text-[#5e3f23] uppercase tracking-[0.3em]">Division 02</span>
                            <h2 className="text-3xl font-serif font-light text-[#1a2d42] mt-1">Fitness & Biometric Coaching</h2>
                        </div>
                        <span className="text-[10px] font-mono text-stone-800 uppercase tracking-widest">[ 5 Valid Certificates ]</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        {fitnessCerts.map((cert, index) => {
                            // Asymmetric columns layout pattern: 1st row gets 7-5 split, 2nd row gets 4-4-4 split
                            const gridClasses = index === 0 ? "md:col-span-7" :
                                index === 1 ? "md:col-span-5" :
                                    "md:col-span-4";

                            return (
                                <div key={index} className={`${gridClasses} bg-white/40 backdrop-blur-xs border border-[#856d56]/15 rounded-sm overflow-hidden group shadow-xs hover:shadow-md transition-all duration-300`}>
                                    <div className="w-full aspect-[16/10] bg-stone-100 relative overflow-hidden border-b border-stone-200/60">
                                        <img
                                            src={cert.img}
                                            alt={cert.title}
                                            className="w-full h-full object-cover filter brightness-[0.96] transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-[#1a2d42]/5 group-hover:bg-transparent transition-colors duration-300" />
                                    </div>
                                    <div className="p-5 space-y-1">
                                        <h4 className="font-serif text-base text-[#1a2d42] leading-snug font-medium">
                                            {cert.title}
                                        </h4>
                                        <p className="font-serif text-xs text-stone-500 leading-relaxed">
                                            {cert.subtitle}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* CATEGORY 3: BEAUTY ATELIER PORTFOLIO (3-Column Matrix) */}
                <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-[#856d56]/10">
                    <div className="border-b border-[#856d56]/30 pb-4 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                        <div>
                            <span className="text-xs font-mono text-[#5e3f23] uppercase tracking-[0.3em]">Division 03</span>
                            <h2 className="text-3xl font-serif font-light text-[#1a2d42] mt-1">Cosmetic & Beauty Therapy Guilds</h2>
                        </div>
                        <span className="text-[10px] font-mono text-stone-800 uppercase tracking-widest">[ 6 Valid Certificates ]</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {beautyCerts.map((cert, index) => (
                            <div key={index} className="bg-white/40 backdrop-blur-xs border border-[#856d56]/15 rounded-sm overflow-hidden group shadow-xs hover:shadow-md transition-all duration-300">
                                <div className="w-full aspect-[4/3] bg-stone-100 relative overflow-hidden border-b border-stone-200/60">
                                    <img
                                        src={cert.img}
                                        alt={cert.title}
                                        className="w-full h-full object-cover filter brightness-[0.97] contrast-[1.01] transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-[#1a2d42]/5 group-hover:bg-transparent transition-colors duration-300" />
                                </div>
                                <div className="p-5 space-y-1">
                                    <h4 className="font-serif text-base text-[#1a2d42] leading-snug font-medium group-hover:text-[#5e3f23] transition-colors duration-300">
                                        {cert.title}
                                    </h4>
                                    <p className="font-serif text-xs text-stone-500 leading-relaxed">
                                        {cert.subtitle}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* =======================================================
            SECTION 3: FIRST AID & EMERGENCY COMPLIANCE (With Images)
           ======================================================= */}
                <section className="max-w-7xl mx-auto px-4 md:px-8 py-10 border-t border-[#856d56]/10">
                    <div className="border-b border-[#856d56]/30 pb-4 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                        <div>
                            <span className="text-xs font-mono text-[#5e3f23] uppercase tracking-[0.3em]">Division 04</span>
                            <h2 className="text-3xl font-serif font-light text-[#1a2d42] mt-1">First Aid & Safety Architecture</h2>
                        </div>
                        <span className="text-[10px] font-mono text-stone-800 uppercase tracking-widest">[ 7 Valid Compliance Assets ]</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {safetyCerts.map((item, idx) => (
                            <div
                                key={idx}
                                className={`group border rounded-sm overflow-hidden transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between ${item.highlight
                                        ? "bg-[#1a2d42] text-white border-transparent"
                                        : "bg-white/40 backdrop-blur-xs border-[#856d56]/15 text-stone-900"
                                    }`}
                            >
                                {/* Certificate Frame Image */}
                                <div className="w-full aspect-[4/3] bg-stone-100 relative overflow-hidden border-b border-stone-200/40">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover filter brightness-[0.95] contrast-[1.02] transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className={`absolute inset-0 transition-colors duration-300 ${item.highlight ? 'bg-[#1a2d42]/10 group-hover:bg-transparent' : 'bg-[#1a2d42]/5 group-hover:bg-transparent'}`} />
                                </div>

                                {/* Verification Meta details */}
                                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                    <div className="space-y-1">
                                        <div className="flex justify-between items-baseline">
                                            <span className={`text-xs font-mono font-bold ${item.highlight ? "text-[#dfcbb5]" : "text-[#5e3f23]"}`}>
                                                {item.year}
                                            </span>
                                            <span className={`text-[9px] font-mono tracking-wider uppercase ${item.highlight ? "text-stone-300" : "text-stone-800"}`}>
                                                {item.badge}
                                            </span>
                                        </div>
                                        <h4 className="font-serif text-base font-medium leading-snug pt-1">
                                            {item.title}
                                        </h4>
                                    </div>

                                    <div className="pt-2 border-t border-[#856d56]/10 flex items-center justify-between">
                                        <span className={`text-[9px] font-mono uppercase tracking-widest ${item.highlight ? "text-[#dfcbb5]/80" : "text-stone-800"}`}>
                                            Status: Active
                                        </span>
                                        <div className={`w-1.5 h-1.5 rounded-full ${item.highlight ? "bg-[#dfcbb5]" : "bg-emerald-600 animate-pulse"}`} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    );
}