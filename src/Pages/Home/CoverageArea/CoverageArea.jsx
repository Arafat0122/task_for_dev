export default function CoverageArea() {
  // Free, live Google Map embed centered precisely on the Manhood Peninsula region
  const googleMapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d50493.5342721833!2d-0.8250000!3d50.7650000!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487433878b209cb1%3A0x6b6df5f1d4ab867!2sManhood%20Peninsula!5e0!3m2!1sen!2suk!4v1718654821000!5m2!1sen!2suk";

  // Key primary locations listed cleanly to assist user search visibility
  const primaryHubs = [
    "West Wittering", "East Wittering", "Itchenor",
    "Birdham", "Selsey", "Bracklesham Bay",
    "Sidlesham", "Earnley", "Donnington"
  ];

  return (
    <section
      className="w-full py-12 md:py-16 px-4 md:px-8 font-sans text-[#111314] bg-transparent select-none"
      aria-label="Service Coverage Areas"
    >
      <div className="max-w-6xl mx-auto">

        {/* Full Width Elegant Header Section - High Readability */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 pb-6 border-b border-[#44301d]/15">
          <div className="max-w-3xl">
            <span className="text-sm uppercase tracking-[0.2em] text-[#44301d] font-extrabold block mb-2">
              Location &amp; Logistics
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#111314] mb-4 leading-tight">
              Service Availability
            </h2>
            <p className="text-[#111314] font-bold text-base md:text-lg leading-relaxed border-l-2 border-[#44301d]/40 pl-5">
              Providing expert, reliable care across the Manhood Peninsula and the wider Chichester region.
              Our focus remains anchored in local dedication and premium professional standards.
            </p>
          </div>

          {/* Subtle Quick Informational Callout */}
          <div className="hidden lg:block text-right max-w-xs">
            <p className="text-xs uppercase tracking-widest text-[#44301d]/70 mb-1 font-extrabold">Primary Zone</p>
            <p className="text-sm font-extrabold text-[#111314]">Manhood Peninsula Catchment</p>
          </div>
        </div>

        {/* Full Width Aesthetic Google Map Container */}
        <div className="group relative w-full h-[480px] md:h-[540px] rounded-xl overflow-hidden shadow-sm border border-[#44301d]/20 bg-white/40 backdrop-blur-sm transition-all duration-300 mb-10">
          <div className="absolute inset-0 pointer-events-none border border-white/20 z-10 rounded-xl" />

          <iframe
            src={googleMapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map of the Manhood Peninsula Service Area"
            className="w-full h-full transition-all duration-700 contrast-[0.98] brightness-[0.98] grayscale-[5%]"
          ></iframe>
        </div>

        {/* Premium Informational Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#44301d]/15 items-start">

          {/* Column 1: Core Hubs List - Fixed contrast text values */}
          <div className="md:col-span-2">
            <span className="text-xs uppercase tracking-widest text-[#44301d] block mb-3 font-extrabold">
              Primary Localities Included
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-base text-[#111314] font-bold">
              {primaryHubs.map((name) => (
                <span key={name} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#44301d]/60" />
                  {name}
                </span>
              ))}
            </div>
          </div>

          {/* Column 2: Specific Mileage Charge Notice Container */}
          <div className="md:text-right md:border-l md:border-[#44301d]/15 md:pl-8">
            <span className="text-xs uppercase tracking-widest text-red-800 block mb-2 font-extrabold">
              Extended Boundary Notice
            </span>
            <p className="text-[#111314] font-bold text-sm leading-relaxed">
              For extended regions beyond our primary coverage, additional fuel charges apply per mile.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}