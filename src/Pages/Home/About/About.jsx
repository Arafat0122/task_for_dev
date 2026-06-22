export default function About() {
  return (
    <section className="w-full relative overflow-hidden px-4 sm:px-6 md:px-12 lg:px-16 py-12 md:py-20 font-sans text-[#111314]">
      {/* Restored the high-end max-7xl 12-column grid container for desktop */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">

        {/* LEFT PROFILE: Restored the premium vinyl image spine layout (5 Columns) */}
        <div className="lg:col-span-5 relative min-h-[350px] sm:min-h-[450px] lg:min-h-0 rounded overflow-hidden group border border-[#856d56]/30 shadow-md">
          <img
            src="massage_pic.png"
            alt="Purls Bespoke Sanctuary Setup"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103"
            draggable="false"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#111314]/20 pointer-events-none" />

          {/* Vertical signature badge - Kept clean and legible */}
          <div className="hidden lg:block absolute bottom-8 left-8 origin-left -rotate-90 translate-y-full text-xs tracking-[0.25em] uppercase text-white font-bold drop-shadow-sm whitespace-nowrap">
            Purls Premium Wellness Environment
          </div>
        </div>

        {/* RIGHT PROFILE: Restored the unbounded essay layout structure (7 Columns) */}
        <div className="lg:col-span-7 flex flex-col justify-center py-2 lg:py-4">

          {/* Header Framework */}
          <div className="mb-6 relative">
            {/* Kept the label text clear at text-sm (14px) instead of microscopic text */}
            <span className="text-sm uppercase tracking-[0.2em] font-extrabold text-[#44301d] block mb-2">
              Personal Brand Story
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111314] leading-tight">
              Excellence, Privacy & Convenience.
            </h2>
          </div>

          {/* Body Paragraphs - High readability combined with premium layout structure */}
          <div className="flex flex-col gap-6 text-lg sm:text-xl leading-relaxed text-[#111314] font-semibold">

            {/* The Quote Block - Strong and prominent without using fading colors */}
            <p className="border-b border-[#856d56]/30 pb-6 text-xl md:text-2xl text-[#111314] font-extrabold leading-relaxed italic">
              "I am a fully qualified and fully insured mobile Massage Therapist, Personal Trainer, and Beautician, offering bespoke services in the privacy and comfort of your own space — whether that’s your home, office, hotel suite, aged care residence, hospital, or holiday property."
            </p>

            {/* Side-by-side columns on tablet/desktop, clean vertical stack on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 pt-2">
              <p className="text-lg text-[#111314] font-bold leading-relaxed">
                I bring all professional equipment and premium products with me, creating a seamless experience tailored to your needs. Each appointment is personalised to support your well-being and lifestyle, offering a discreet, professional service tailored to clients who value excellence, privacy, and convenience.
              </p>

              <p className="text-lg text-[#111314] font-bold leading-relaxed border-t border-[#856d56]/20 pt-4 md:border-t-0 md:pt-0">
                With over a decade of professional experience in Australia, I bring a unique blend of advanced skill, deep empathy, and global perspective to my work. After 10 transformative years abroad, I’ve returned home to launch a business rooted in excellence, integrity, and a deep commitment to those I serve.
              </p>
            </div>

          </div>

          {/* Minimalist Editorial Footer Line */}
          <div className="mt-10 flex items-center gap-4 text-sm tracking-[0.15em] uppercase text-[#111314] font-extrabold">
            <span>Est. UK</span>
            <div className="w-2 h-2 rounded-full bg-[#856d56]" />
            <span>10+ Years Experience</span>
          </div>

        </div>

      </div>
    </section>
  );
}