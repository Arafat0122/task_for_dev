import Update from "../../Common/Update/Update";

export default function CharityPage() {
    const payPalUrl = "https://www.paypal.com/ncp/payment/C8TQ5V8TGAEB6";

    // Dynamic QR Code generation using a premium minimalist API matching the layout theme
    const qrCodeImg = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(payPalUrl)}&color=1a2d42&margin=10`;

    return (
        <main className="w-full relative text-stone-900 min-h-screen overflow-x-hidden pb-12">
            <Update />
            <div className="relative z-10">

                {/* =======================================================
            SECTION 1: EDITORIAL MEMORIAM HERO
           ======================================================= */}
                <section className="max-w-4xl mx-auto pt-5 pb-16 px-4 text-center space-y-6">
                    <span className="text-[11px] uppercase tracking-[0.5em] text-[#55381e] font-bold block">
                        Channel Expedition
                    </span>

                    <h1 className="text-3xl sm:text-6xl font-serif font-light text-[#1a2d42] leading-[1.15] tracking-tight max-w-3xl mx-auto">
                        Swimming from <br />
                        <span className="italic text-[#5e4329] font-light">Jersey to France</span>
                    </h1>

                    <div className="w-16 h-[1px] bg-[#856d56]/40 mx-auto my-4" />

                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-stone-500">
                        In Loving Memory of Anthony Gerald Joseph
                    </p>
                    <p className="font-serif text-xl sm:text-2xl text-[#1a2d42] italic tracking-wide font-light">
                        “TJ, Tony, Teej”
                    </p>
                </section>

                {/* =======================================================
            SECTION 2: TRANSACTIONAL GATEWAY (QR + LINK)
           ======================================================= */}
                <section className="max-w-5xl mx-auto px-4 pb-20">
                    <div className="bg-white/40 backdrop-blur-md border border-[#856d56]/20 rounded-sm p-6 sm:p-12 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

                        {/* Action Text */}
                        <div className="md:col-span-7 space-y-4">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#856d56] block">
                                Direct Contribution Gate
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#1a2d42]">
                                Please Donate Here
                            </h2>
                            <p className="text-stone-600 font-serif text-sm leading-relaxed max-w-md">
                                We invite you to join us in making an immediate difference by donating just <strong className="text-[#1a2d42]">£1 or £2</strong>. While it may feel modest, collective community action ensures these essential organisations thrive.
                            </p>

                            <div className="pt-4">
                                <a
                                    href={payPalUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex bg-[#1a2d42] hover:bg-[#856d56] text-white font-mono text-xs uppercase tracking-widest px-8 py-3.5 rounded-xs transition-colors duration-300 shadow-xs"
                                >
                                    Launch PayPal Secure Portal →
                                </a>
                            </div>
                        </div>

                        {/* QR Code Graphic Housing */}
                        <div className="md:col-span-5 flex flex-col items-center justify-center bg-white/60 p-6 border border-stone-200/60 rounded-xs space-y-3">
                            <div className="w-44 h-44 bg-stone-100 p-2 border border-stone-200/80 flex items-center justify-center">
                                <img
                                    src={qrCodeImg}
                                    alt="PayPal Donation QR Code"
                                    className="w-full h-full object-contain filter brightness-[1.02]"
                                />
                            </div>
                            <p className="text-[10px] font-mono uppercase tracking-wider text-stone-400 text-center">
                                Scan via camera to donate directly
                            </p>
                        </div>

                    </div>
                </section>

                {/* =======================================================
            SECTION 3: THE NARRATIVE MANIFESTO
           ======================================================= */}
                <section className="max-w-3xl mx-auto px-4 pb-24 space-y-8">
                    <div className="flex items-center gap-4">
                        <span className="text-xs font-mono text-stone-400 uppercase tracking-widest">The Mission</span>
                        <div className="flex-1 h-[1px] bg-stone-200" />
                        <span className="text-xs font-mono text-[#856d56] uppercase tracking-widest">[ Core Brief ]</span>
                    </div>

                    <div className="space-y-6 text-stone-700 font-serif text-base sm:text-lg leading-relaxed tracking-wide font-light">
                        <p>
                            In August 2026, a dedicated team will embark on an extraordinary journey, swimming from Jersey to France in heartfelt memory of TJ. This swim is not just a grueling physical challenge, but a powerful tribute to a life that touched so many.
                        </p>
                        <p>
                            The team, composed of his sister <strong className="text-stone-900 font-medium">Yvette Joseph</strong> and close friend <strong className="text-stone-900 font-medium">Claudia Purley</strong>, is completely united by a shared commitment to honour this timeless legacy through real, direct action.
                        </p>
                        <p>
                            Together, we can turn this endurance event into a beautiful beacon of hope, resilience, and strength for all who depend on these services daily.
                        </p>
                    </div>
                </section>

                {/* =======================================================
            SECTION 4: EQUAL ALLOCATION (THE CAUSES)
           ======================================================= */}
                <section className="max-w-6xl mx-auto px-4 pb-24">
                    <div className="border-b border-[#856d56]/20 pb-4 mb-10 text-center sm:text-left">
                        <span className="text-xs font-mono text-[#856d56] uppercase tracking-[0.3em] block mb-1">Fund Allocation Portfolio</span>
                        <h3 className="text-2xl font-serif font-light text-[#1a2d42]">Shared Foundations • Split 50/50</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* Cause 1: RNLI */}
                        <div className="bg-white/30 backdrop-blur-xs border border-stone-200 p-8 rounded-xs space-y-4 flex flex-col justify-between group hover:border-[#856d56]/30 transition-colors">
                            <div className="space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-200 pb-2">
                                    <span className="font-mono text-xs uppercase tracking-widest text-[#856d56] font-bold">Allocation Unit A</span>
                                    <span className="font-mono text-[10px] text-stone-400">50% Share</span>
                                </div>
                                <h4 className="font-serif text-xl text-[#1a2d42] font-medium">
                                    RNLI — Royal National Lifeboat Institution
                                </h4>
                                <p className="font-serif text-xs text-stone-600 leading-relaxed">
                                    A foundational charity working tirelessly day and night to save vulnerable lives across dangerous coastal regions and open waters, providing vital response frameworks when safety metrics fail.
                                </p>
                            </div>
                            <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest pt-4 block">
                                Status: Verified Recipient
                            </span>
                        </div>

                        {/* Cause 2: Itchenor Sea Wall */}
                        <div className="bg-white/30 backdrop-blur-xs border border-stone-200 p-8 rounded-xs space-y-4 flex flex-col justify-between group hover:border-[#856d56]/30 transition-colors">
                            <div className="space-y-3">
                                <div className="flex justify-between items-baseline border-b border-stone-200 pb-2">
                                    <span className="font-mono text-xs uppercase tracking-widest text-[#856d56] font-bold">Allocation Unit B</span>
                                    <span className="font-mono text-[10px] text-stone-400">50% Share</span>
                                </div>
                                <h4 className="font-serif text-xl text-[#1a2d42] font-medium">
                                    The Critical Itchenor Sea Wall Project
                                </h4>
                                <p className="font-serif text-xs text-stone-600 leading-relaxed">
                                    An essential local infrastructural endeavor focused directly on protecting coastal ecosystems and heritage communities from severe real-world acceleration of tidal erosion, structural damage, and persistent coastal flooding.
                                </p>
                            </div>
                            <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest pt-4 block">
                                Status: Local Infrastructure Asset
                            </span>
                        </div>

                    </div>
                </section>

            </div>
        </main>
    );
}