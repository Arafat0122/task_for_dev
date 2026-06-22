import { Link } from "react-router-dom";

export default function HomeBookingCTA() {
  const whatsappUrl = "https://wa.me/121212121212?text=Hello%20Purls%2C%20I%20would%20like%20to%20enquire%20about%20booking%20a%20bespoke%20wellness%20consultation.";

  return (
    <section
      className="w-full py-12 md:py-16 px-4 md:px-8 relative overflow-hidden font-sans text-[#111314] bg-transparent select-none"
      aria-label="Appointment Consultation Booking"
    >
      {/* Decorative Accent Line */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[1px] h-16 bg-gradient-to-b from-[#44301d]/20 to-transparent pointer-events-none hidden lg:block" />

      <div className="max-w-6xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-center">

          {/* Left Column: Elite Architectural Header Framework */}
          <div className="lg:col-span-7 space-y-5 text-left relative z-10">
            <div className="inline-flex items-center gap-4 group">
              <span className="w-12 h-[1px] bg-[#44301d] transition-all duration-500 group-hover:w-16" />
              <span className="text-xs uppercase tracking-[0.2em] text-[#44301d] font-extrabold">
                Bespoke Wellness Care
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#111314] leading-tight">
              Begin Your Journey to <br />
              <span className="text-[#44301d] relative inline-block">
                Tailored Recovery
                {/* Micro underline highlight accent */}
                <span className="absolute left-0 bottom-1 w-full h-[2px] bg-[#44301d]/30" />
              </span>
            </h2>

            <p className="text-[#111314] font-bold text-base md:text-lg leading-relaxed max-w-2xl border-l-2 border-[#44301d]/40 pl-6 py-1">
              Whether you are looking to arrange a local consultation on the Peninsula or have specific scheduling requests, we are here to support your goals with seamless, dedicated professional attention.
            </p>

            {/* Premium Client Trust Indicators */}
            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-widest text-[#44301d] font-extrabold">
              <span className="flex items-center gap-2">01 / Private Practices</span>
              <span className="flex items-center gap-2">02 / Customized Rituals</span>
            </div>
          </div>

          {/* Right Column: High-End Floating Interactive Panel */}
          <div className="lg:col-span-5 w-full relative z-10">
            <div className="relative p-6 md:p-10 border border-[#44301d]/20 rounded-xl backdrop-blur-md shadow-sm transition-all duration-700 hover:border-[#44301d]/45 group bg-white/40">

              {/* Fine-art Corner Overlays */}
              <div className="absolute top-0 left-0 w-4 h-[1px] bg-[#44301d]" />
              <div className="absolute top-0 left-0 w-[1px] h-4 bg-[#44301d]" />
              <div className="absolute bottom-0 right-0 w-4 h-[1px] bg-[#44301d]" />
              <div className="absolute bottom-0 right-0 w-[1px] h-4 bg-[#44301d]" />

              <div className="mb-4">
                <span className="text-xs uppercase tracking-[0.25em] text-[#44301d] block mb-1 font-extrabold">
                  Direct Channel
                </span>
                <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-[#111314]">
                  Appointment Booking
                </h3>
              </div>

              <p className="text-sm text-[#111314] font-bold mb-6 leading-relaxed">
                Skip complex portal registration. Click below to initiate an immediate, secure one-on-one conversation regarding clinical consultation details, home services, and calendar scheduling.
              </p>

              {/* Seamlessly Animated Button Asset with Preserved Original Hover Engine */}
              <div className="flex justify-center">
                <Link
                  to={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-64 lg:w-full inline-flex items-center justify-between px-6 py-4 bg-[#44301d] text-white font-bold text-xl uppercase tracking-[0.25em] rounded-lg relative overflow-hidden group transition-colors duration-300 hover:bg-black select-none"
                >
                  {/* LAYER 1: Instant Black color panel transition (Underneath) */}
                  <div
                    className="absolute inset-0 bg-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
                  />

                  {/* LAYER 2: The Mask 1 Animated Sprite Texture Canvas Sheet */}
                  {/* Keeps your custom sprite effects untouched, but handles background exclusively */}
                  <div
                    className="mask-sprite-layer absolute inset-0 w-[101%] h-full pointer-events-none mix-blend-screen z-10"
                  />

                  {/* LAYER 3: Dedicated static foreground contents (Always visible on all screens) */}
                  <div className="relative w-full flex items-center justify-between z-20 pointer-events-none">
                    <span className="font-extrabold text-xs uppercase tracking-[0.25em] text-white antialiased">
                      Consultation
                    </span>

                    <div className="flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white transform transition-transform duration-500 ease-out group-hover:translate-x-1.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Dynamic Status Metric */}
              <div className="mt-5 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.15em] text-[#111314] font-extrabold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Concierge active & responding</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}