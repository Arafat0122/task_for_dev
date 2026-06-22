import { Link } from "react-router-dom";

export default function Services() {
  const servicesData = [
    {
      id: "massage-therapy",
      title: "Massage Therapy",
      tagline: "01 / RESTORATIVE BODYWORK",
      shortDescription: "Focuses on fixing underlying issues, whether they are related to muscle injuries, posture imbalances, or chronic tension patterns.",
      image: "/massage_pic.png",
      path: "/massage-therapy",
      seoAlt: "Bespoke deep tissue and remedial mobile massage therapy room setup by Purls",
      schemaType: "MassageTherapy",
      icon: (
        <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v16m-8-8h16M6 6l12 12M18 6L6 12" />
        </svg>
      )
    },
    {
      id: "seated-massage",
      title: "Seated Massage",
      tagline: "02 / TARGETED RELIEF",
      shortDescription: "Enjoy quick, effective relief with our seated massage — quick, clothed relief for back, neck, and shoulder tension perfect for corporate workplaces or events.",
      image: "https://purls-group.co.uk/wp-content/uploads/2025/08/Untitled-design-2.png",
      path: "/seated-massage",
      seoAlt: "Professional on-site seated corporate massage chair configuration",
      schemaType: "WellnessProgram",
      icon: (
        <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h12" />
        </svg>
      )
    },
    {
      id: "personal-training",
      title: "Personal Training",
      tagline: "03 / KINETIC MOBILITY",
      shortDescription: "I am a personal trainer who specialises in rehabilitation with my primary focus on promoting long-term joint longevity, structural mobility, and functional strength.",
      image: "https://purls-group.co.uk/wp-content/uploads/2025/08/Untitled-design-2025-08-04T182155.647.png",
      path: "/fitness",
      seoAlt: "Personal training mobility rehabilitation and functional movement coaching",
      schemaType: "ExercisePlan",
      icon: (
        <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 5l7 7-7 7M4 12h16" />
        </svg>
      )
    },
    {
      id: "beauty-packages",
      title: "Beauty Packages",
      tagline: "04 / RADIANT SKINCARE",
      shortDescription: "Indulge in our carefully curated luxury beauty packages designed to refresh, rejuvenate, and restore your skin's natural radiance in your own private space.",
      image: "https://purls-group.co.uk/wp-content/uploads/2025/08/Untitled-design-1.png",
      path: "/beauty-packages",
      seoAlt: "Premium organic beauty treatments and luxury facial wellness products",
      schemaType: "Beautician",
      icon: (
        <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3l8 4.5v9L12 21L4 16.5v-9L12 3z" />
        </svg>
      )
    }
  ];

  const rows = [
    [servicesData[0], servicesData[1]],
    [servicesData[2], servicesData[3]]
  ];

  return (
    <section
      className="w-full relative overflow-hidden py-12 md:py-16 px-4 md:px-8 font-sans text-[#111314] bg-transparent select-none"
      aria-label="Purls Wellness Disciplines"
    >
      <div className="max-w-6xl mx-auto">

        {/* HIGH-READABILITY HEADER */}
        <div className="mb-12 md:mb-16 flex flex-col items-center text-center">
          <span className="text-sm uppercase tracking-[0.2em] text-[#44301d] font-extrabold mb-2">
            Bespoke Portfolios
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#111314] max-w-3xl leading-tight">
            The Wellness Disciplines
          </h2>
          <div className="w-16 h-[2px] bg-[#44301d]/40 mt-4" />
        </div>

        {/* STAGGERED FILMSTRIP GRID */}
        <div className="flex flex-col gap-12 md:gap-20 lg:pb-24">
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start"
            >
              {row.map((service, serviceIndex) => {
                const isEvenCard = serviceIndex % 2 === 1;

                return (
                  <article
                    key={service.id}
                    itemScope
                    itemType="https://schema.org/Service"
                    className={`group flex flex-col gap-5 relative border border-[#44301d]/20 rounded-xl p-4 bg-white/40 backdrop-blur-sm shadow-sm transition-all duration-300 ${
                      isEvenCard ? "md:translate-y-12 lg:translate-y-16" : ""
                    }`}
                  >

                    {/* VISUAL IMAGE FRAME */}
                    <div className="w-full aspect-[4/3] md:aspect-[16/11] overflow-hidden bg-[#111314]/5 relative rounded border border-[#44301d]/20 shadow-sm">
                      <img
                        src={service.image}
                        alt={service.seoAlt}
                        itemProp="image"
                        className="w-full h-full object-cover filter brightness-[0.96] contrast-[1.01] transition-transform duration-[1200ms] ease-out group-hover:scale-103"
                        loading="lazy"
                      />
                    </div>

                    {/* TYPOGRAPHY CONTENT BLOCK */}
                    <div className="flex flex-col gap-3 px-1">

                      {/* Meta Line Accent */}
                      <div className="flex items-center gap-3 text-[#44301d]">
                        <span className="text-xs font-bold tracking-[0.15em]">
                          {service.tagline}
                        </span>
                        <div className="w-6 h-[1px] bg-[#44301d]/30" />
                        <div className="text-[#44301d]">
                          {service.icon}
                        </div>
                      </div>

                      {/* Crisp Header Level */}
                      <h3
                        itemProp="name"
                        className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#111314]"
                      >
                        {service.title}
                      </h3>

                      {/* High-Readability Body Copy */}
                      <p
                        itemProp="description"
                        className="text-base text-[#111314] font-bold leading-relaxed"
                      >
                        {service.shortDescription}
                      </p>

                      {/* RESTORED HOVER SPRITE CANVAS BUTTON BLOCK */}
                      <div className="pt-4 flex justify-start">
                        <Link
                          to={service.path}
                          className="group/btn inline-flex items-center justify-between gap-4 px-6 py-4 bg-[#44301d] text-white font-sans text-xs uppercase tracking-[0.25em] rounded-xl relative overflow-hidden transition-colors duration-0 hover:bg-black w-fit shadow-sm"
                        >
                          {/* Clean Layer 1: The Sprite Canvas Element */}
                          <div className="mask-urban-layer" />

                          {/* Clean Layer 2: Button content elements forced over the z-index background layout stack */}
                          <span className="relative z-10 transition-transform duration-500 group-hover/btn:translate-x-0.5 pointer-events-none text-white font-bold">
                            Discover Details
                          </span>

                          <div className="relative z-10 flex items-center justify-center pointer-events-none text-white">
                            <svg
                              className="w-4 h-4 transform transition-transform duration-500 ease-out group-hover/btn:translate-x-1 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </div>
                        </Link>
                      </div>
                    </div>

                    {/* Search Engine Structural Metadata */}
                    <meta itemProp="serviceType" content={service.schemaType} />
                    <meta itemProp="provider" content="Purls Bespoke Wellness" />
                  </article>
                );
              })}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}