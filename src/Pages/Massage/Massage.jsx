
const servicesData = [
    {
        id: "remedial",
        title: "Remedial Body", // 13 chars
        tagline: "Clinical Restoration",
        shortDescription: "Focuses on fixing underlying issues, whether they are related to muscle injuries, postural imbalances, or chronic pain. Offering long-term benefits that improve recovery and mobility, reduced pain and restore proper function and range of motion.",
        image: "https://purls-group.co.uk/wp-content/uploads/2025/08/Untitled-design-2025-08-22T164833.887.png",
        seoAlt: "Remedial massage therapy session focused on postural alignment and chronic pain relief on the Manhood Peninsula.",
        schemaType: "MedicalTherapy"
    },
    {
        id: "deep-tissue",
        title: "Deep Tissue", // 11 chars
        tagline: "Fascia Release",
        shortDescription: "Uses a slow, intense pressure to focus on fascia, knots and adhesions, designed to target deeper layers of muscle and connective tissue. By working on deeper muscle layers, it can release long-held muscle tension and provide lasting relief. Some people may experience soreness or discomfort after a deep tissue massage, similar to the feeling of muscle soreness after exercise.",
        image: "https://purls-group.co.uk/wp-content/uploads/2025/08/Untitled-design-2025-08-22T164532.247.png",
        seoAlt: "Deep tissue physical muscle manipulation therapy targetting deep connective tissue release.",
        schemaType: "TherapeuticProcedure"
    },
    {
        id: "sports-specific",
        title: "Sports Specific", // 14 chars
        tagline: "Performance Boost",
        shortDescription: "Uses incredibly effective tools for athletes and individuals involved in physical activity, helping improve flexibility, strength, and overall muscle health. Sports massage is aimed at preventing injury, enhancing performance, and reducing recovery time after physical exertion.",
        image: "https://purls-group.co.uk/wp-content/uploads/2025/08/Untitled-design-2025-08-22T164942.075.png",
        seoAlt: "Sports specific massage therapy targeted at athletic recovery and injury prevention performance.",
        schemaType: "PhysicalTherapy"
    },
    {
        id: "pregnancy",
        title: "Prenatal Care", // 13 chars
        tagline: "Maternal Comfort",
        shortDescription: "Is a specialised form of massage therapy designed for expectant mothers. Side laying, to ensure comfort and safety, gentle strokes and kneading are applied to relieve common pregnancy discomforts such as pain caused by posture changes and swollen feet. Regulate hormones and enhancing blood flow promotes better oxygen flow for both mother and baby. (Recommended after the first trimester).",
        image: "https://purls-group.co.uk/wp-content/uploads/2025/06/Untitled-design-2025-06-11T200156.235.png",
        seoAlt: "Specialized prenatal side-laying pregnancy massage for maternal wellness and circulatory support.",
        schemaType: "TherapeuticProcedure"
    },
    {
        id: "lymphatic-drainage",
        title: "Lymph Drainage", // 14 chars
        tagline: "Immune Detox",
        shortDescription: "Is a gentle, yet powerful technique aimed at stimulating the lymphatic system to encourage the removal of toxins, waste, and excess fluids from the body. It is particularly useful in boosting immune function, reducing swelling, and enhancing overall health. Great for people pre/post surgery and those living sedentary lifestyles.",
        image: "https://purls-group.co.uk/wp-content/uploads/2025/08/Untitled-design-2025-08-22T165108.884.png",
        seoAlt: "Lymphatic drainage therapy application for fluid regulation and immune boosting post-surgery recovery.",
        schemaType: "MedicalTherapy"
    },
    {
        id: "aromatherapy-hot-stones",
        title: "Stone Ritual", // 12 chars
        tagline: "Holistic Thermal",
        shortDescription: "Is a holistic therapy that blends the benefits of massage with the therapeutic properties of essential oils. Hot stones work to ease muscle tension and pain, while essential oils target specific physical or emotional concerns. The combination of aromatherapy and heat promotes a deep sense of relaxation, calming both the body and mind.",
        image: "https://purls-group.co.uk/wp-content/uploads/2025/09/Massage_Aroma__hot_stones-2048x1824.jpg",
        seoAlt: "Premium basalt hot stone therapy session with absolute essential oil aromatherapy blending.",
        schemaType: "AlternativeTherapy"
    },
    {
        id: "child-massage",
        title: "Infant/Toddler/ Child Massage", // 15 chars
        tagline: "Nurturing Bonds",
        shortDescription: "Helps you incorporate nurturing touch into your daily routine. Techniques of soft, gentle strokes aim to strengthen the bond between child and parent by encouraging the release of oxytocin. A beautiful ritual to promote relaxation by reducing stress for both, whilst boosting the child’s emotional security and trust. This massage stimulates sensory development, relieves discomfort from gas, colic, and constipation and supports muscle development and flexibility. (Recommended from 2 weeks, once umbilical stump has fallen off).",
        image: "https://www.lapauseyogachaud.com/wp-content/uploads/2025/01/boy-toddler-relaxes-from-therapeutic-massage-physiotherapist-working-with-patient-clinic-back-child.webp",
        seoAlt: "Gentle infant and toddler pediatric massage training session promoting physiological trust bounds.",
        schemaType: "TherapeuticProcedure"
    },
    {
        id: "indian-head",
        title: "Indian Head Massage", // 11 chars
        tagline: "Ayurvedic Clarity",
        shortDescription: " Is an ancient and powerful healing practice with deep roots in Ayurvedic tradition. By focusing on the head, neck, shoulders and upper back, it helps to relieve stress, improve circulation, support hair health, and boost overall well-being. The practice encourages relaxation and a sense of well-being, which, according to Ayurvedic principles, promotes mental clarity, emotional balance, and physical health.",
        image: "https://purls-group.co.uk/wp-content/uploads/2025/08/Untitled-design-2025-08-22T165238.909.png",
        seoAlt: "Traditional Ayurvedic Indian head massage focusing on upper back cervical alignment and scalp circulation.",
        schemaType: "AlternativeTherapy"
    },
    {
        id: "thai-massage",
        title: "Thai Massage", // 12 chars
        tagline: "Somatic Realignment",
        shortDescription: "Is an ancient healing technique that combines elements of stretching, gentle rhythmic pressure, and musculoskeletal manipulation to promote health and relaxation. Performed on a soft mattress on the floor, the yoga-like stretches increase flexibility, improve range of motion, and aligns posture. The calming nature of this massage lowers stress levels, balances energy, and encourages mental clarity.",
        image: "https://purls-group.co.uk/wp-content/uploads/2025/06/Untitled-design-2025-06-14T165102.092.png",
        seoAlt: "Traditional floor mat Thai massage therapy using structured yoga stretching techniques.",
        schemaType: "PhysicalTherapy"
    },
    {
        id: "aged-care",
        title: "Aged Care", // 9 chars
        tagline: "Geriatric Comfort",
        shortDescription: "Treatments improve the quality of life for elderly individuals, particularly those in nursing or aged care homes. Promoting a sense of calm by reducing stress and agitation and alleviating feelings of loneliness, depression, and anxiety. Not only physical comfort, but in providing mental and emotional peace for elderly residents.",
        image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80",
        seoAlt: "Gentle geriatric mobile massage therapy for physical ease and cognitive calm in senior living residences.",
        schemaType: "GeriatricCare"
    },
    {
        id: "palliative-care",
        title: "Palliative", // 10 chars
        tagline: "Symptom Dignity",
        shortDescription: "Treatments aimed at improving the quality of life for those with serious, chronic, or terminal conditions, focusing on comfort, symptom management, and emotional support. Eases pain and discomfort, especially for individuals with limited mobility or chronic conditions whilst maintaining a sense of dignity and independence.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfEtCfPCR108ZjDTC9IeDuV03BJcKeZxcq3F0Yj2Q1TdCQQcWuOsz8ojPj&s=10",
        seoAlt: "Compassionate clinical palliative care massage therapy for terminal symptom pain management.",
        schemaType: "MedicalTherapy"
    },
    {
        id: "bereavement",
        title: "Bereavement", // 11 chars
        tagline: "Grief Sanctuary",
        shortDescription: " Is a peaceful massage for people in their early days, weeks and months of grieving. This type of massage can be a powerful component of self-care in meeting you right where you are during the stressful and sensitive time in your grief journey.",
        image: "https://purls-group.co.uk/wp-content/uploads/2025/06/Untitled-design-2025-06-14T165738.204.png",
        seoAlt: "Somatic grief decompression bereavement massage therapy facilitating nervous system safety.",
        schemaType: "TherapeuticProcedure"
    }
];

export default function Massage() {
    const baseWhatsappNumber = "121212121212";

    // Group services into chunks of 2 for grid row presentation
    const chunkedRows = [];
    for (let i = 0; i < servicesData.length; i += 2) {
        chunkedRows.push(servicesData.slice(i, i + 2));
    }

    return (
        <main className="w-full relative antique-parchment-container text-stone-900 min-h-screen">
            {/* Absolute Overlays to protect text clarity against the multi-layered background */}
            <div className="relative z-10">

                {/* =======================================================
            SECTION 1: HERO NARRATIVE (Local Authority Hook)
           ======================================================= */}
                <section className="relative max-w-6xl mx-auto pt-20 pb-24 px-6 text-center select-none">

                    {/* ELEVATED SUBTLE EYEBROW - Higher weight and crisp contrast */}
                    <span className="block text-xs uppercase tracking-[0.25em] text-[#5c4a39] font-black mb-5 md:mb-6">
                        Bespoke Mobile Therapy
                    </span>

                    {/* TYPOGRAPHIC HERO HEADER - Font weight increased to font-normal to hold up fine lines */}
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-semibold md:font-normal text-[#142435] leading-[1.15] mb-8 tracking-tight max-w-5xl mx-auto">
                        Clinical Precision. <br className="hidden sm:inline" />
                        <span className="italic text-[#5c4a39] font-serif font-normal">Sanctuary Comfort.</span>
                    </h1>

                    {/* LUXURY-LEANING BRAND DESCRIPTION - Darkened to maximum legibility */}
                    <p className="text-stone-950 font-serif text-lg md:text-xl max-w-2xl mx-auto leading-relaxed italic antialiased">
                        Bringing elite clinical rehabilitation, specialized manual therapies, and dedicated somatic recovery directly to private residences across West Sussex.
                    </p>

                </section>
                {/* =======================================================
            SECTION 2: TRANSACTIONAL PRICING ARCHITECTURE
           ======================================================= */}
                <section className="max-w-5xl mx-auto px-2 sm:px-4 pb-20 select-none">
                    {/* SINGLE LINE CONTAINER - Stays horizontal everywhere with mobile-optimized padding */}
                    <div className="border-t border-b border-[#856d56]/30 py-5 md:py-10 flex flex-row justify-between items-center bg-white/30 backdrop-blur-sm rounded-sm gap-1 sm:gap-4 md:gap-8 text-center">

                        {/* 60 Mins Tier */}
                        <div className="flex-1 px-0 sm:px-4 border-r border-[#856d56]/20 flex flex-col justify-center items-center gap-1 md:space-y-3">
                            <div className="text-lg sm:text-2xl md:text-3xl font-serif font-normal md:font-light text-[#1a2d42] whitespace-nowrap">60 Mins</div>
                            <div className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#5e4937] font-semibold">£80</div>
                        </div>

                        {/* 90 Mins Tier */}
                        <div className="flex-1 px-0 sm:px-4 border-r border-[#856d56]/20 flex flex-col justify-center items-center gap-1 md:space-y-3">
                            <div className="text-lg sm:text-2xl md:text-3xl font-serif font-normal md:font-light text-[#1a2d42] whitespace-nowrap">90 Mins</div>
                            <div className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#5e4937] font-semibold">£110</div>
                        </div>

                        {/* 120 Mins Tier */}
                        <div className="flex-1 px-0 sm:px-4 flex flex-col justify-center items-center gap-1 md:space-y-3">
                            <div className="text-lg sm:text-2xl md:text-3xl font-serif font-normal md:font-light text-[#1a2d42] whitespace-nowrap">120 Mins</div>
                            <div className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#5e4937] font-semibold">£130</div>
                        </div>

                    </div>
                </section>

                {/* =======================================================
            SECTION 3: DISCIPLINE GALLERY (Using Mask 2 Buttons)
           ======================================================= */}
                <section className="w-full py-16 px-4 md:px-8 md:pb-32 max-w-6xl mx-auto select-none">

                    {/* HEADER SECTION */}
                    <div className="mb-7 flex flex-col items-center text-center">
                        <span className="text-[11px] uppercase tracking-[0.45em] text-[#473626] font-bold mb-4">
                            Bespoke Portfolios
                        </span>
                        <h2 className="text-[34px] md:text-5xl font-serif font-normal tracking-wide text-[#1a2d42] max-w-3xl leading-tight">
                            The Wellness Disciplines
                        </h2>
                        <div className="w-16 h-[1px] bg-[#856d56]/40 mt-6" />
                    </div>

                    {/* GRID CONTAINER */}
                    {/* Changed grid alignment to items-stretch so cards share an identical height profile per row */}
                    <div className="flex flex-col gap-12 lg:gap-16">
                        {chunkedRows.map((row, rowIndex) => (
                            <div
                                key={rowIndex}
                                className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-stretch"
                            >
                                {row.map((service, serviceIndex) => {
                                    const isEvenCard = serviceIndex % 2 === 1;

                                    // Pre-build dynamic localized booking message details
                                    const bookingMessage = `Hello, I would like to book a ${service.title} session (${service.tagline}). Please let me know your current availability.`;
                                    const dynamicWhatsappUrl = `https://wa.me/${baseWhatsappNumber}?text=${encodeURIComponent(bookingMessage)}`;

                                    return (
                                        <article
                                            key={service.id}
                                            itemScope
                                            itemType="https://schema.org/Service"
                                            className={`group flex flex-col justify-between relative p-5 rounded-sm transition-all duration-500 bg-white/10 backdrop-blur-xs border border-[#856d56]/10 hover:border-[#856d56]/30 ${isEvenCard ? "md:translate-y-16 lg:translate-y-20" : ""
                                                }`}
                                        >
                                            {/* TOP CONTENT WRAPPER */}
                                            <div className="flex flex-col gap-5">

                                                {/* VISUAL IMAGE FRAME */}
                                                <div className="w-full aspect-[4/3] md:aspect-[16/11] overflow-hidden bg-stone-200 relative rounded-sm shadow-md border border-[#856d56]/20">
                                                    <img
                                                        src={service.image}
                                                        alt={service.seoAlt}
                                                        itemProp="image"
                                                        className="w-full h-full object-cover filter brightness-[0.94] contrast-[1.02] transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                                                        loading="lazy"
                                                    />
                                                    <div className="absolute inset-4 border border-white/20 pointer-events-none transition-all duration-500 group-hover:inset-3" />
                                                </div>

                                                {/* TYPOGRAPHY CONTENT BLOCK */}
                                                <div className="flex flex-col gap-3 px-1 max-w-xl">

                                                    {/* Meta Line Accent - Bold, crisp, and deepened for contrast */}
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-xs font-sans uppercase tracking-[0.25em] text-[#5c4a39] font-extrabold antialiased">
                                                            {service.tagline}
                                                        </span>
                                                        <div className="w-8 h-[1.5px] bg-[#5c4a39]/40" />
                                                    </div>

                                                    {/* Title Level */}
                                                    <h3
                                                        itemProp="name"
                                                        className="text-4xl font-serif font-light text-[#1a2d42] transition-colors duration-300"
                                                    >
                                                        {service.title}
                                                    </h3>

                                                    {/* Body Copy - Increased font scale and contrast to survive on fluid gradients */}
                                                    <p
                                                        itemProp="description"
                                                        className="text-[19px] md:text-xl text-stone-950 font-serif leading-relaxed tracking-wide mt-1 antialiased"
                                                    >
                                                        {service.shortDescription}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* INTERACTIVE ACTION TRIGGER (URBAN SPRITE MASK RESTORED) */}
                                            {/* Anchored bottom margin cleanly via dedicated wrapper box */}
                                            <div className="pt-5 px-1">
                                                <a
                                                    href={dynamicWhatsappUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group/btn inline-flex items-center justify-between px-6 py-4 bg-[#1a2d42] text-white font-serif text-base uppercase tracking-[0.25em] rounded-sm relative overflow-hidden transition-colors duration-0 hover:bg-black w-full sm:w-auto sm:min-w-[240px]"
                                                >
                                                    {/* Layer 1: The Mask 2 Sprite Canvas Element */}
                                                    <div className="mask-urban-layer" />

                                                    {/* Layer 2: Foreground Typography String */}
                                                    <span className="relative z-10 transition-transform duration-500 group-hover/btn:translate-x-0.5 pointer-events-none text-white">
                                                        Book via WhatsApp
                                                    </span>

                                                    {/* Layer 3: Interactive Vector Arrow Accent */}
                                                    <div className="relative z-10 flex items-center justify-center pointer-events-none text-white">
                                                        <svg
                                                            className="w-4 h-4 transform transition-transform duration-500 ease-out group-hover/btn:translate-x-1"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="1.25"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                        </svg>
                                                    </div>
                                                </a>
                                            </div>

                                            {/* SEO Structural Metadata Attributes */}
                                            <meta itemProp="serviceType" content={service.schemaType} />
                                            <meta itemProp="provider" content="Purls Bespoke Wellness" />
                                        </article>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    );
}