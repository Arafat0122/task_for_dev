import { useState } from "react";
import Update from "../../Common/Update/Update";

export default function EventsPage() {
    const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
    const [formData, setFormData] = useState({ name: "", email: "", eventSelection: "Both" });

    const events = [
        {
            id: "EVT-RUN",
            type: "Weekly Run",
            title: "The Coastal Social Run",
            schedule: "Every Saturday Morning — 07:30 AM",
            pace: "Conversational & Inclusive (5k & 10k routes)",
            meetingPoint: "The Itchenor Coastal Path Gate",
            description: "A low-intensity, conversational community run focusing on cadence tracking, post-run decompression, and group accountability.",
            badge: "All Levels Welcome"
        },
        {
            id: "EVT-SWIM",
            type: "Open Water Swim",
            title: "The Sunrise Channel Deep",
            schedule: "Every Sunday Morning — 06:45 AM (High Tide Dependent)",
            pace: "Structured open water paths with spotters",
            meetingPoint: "Chichester Harbour / Appledram Slipway",
            description: "An open-water cold plunge and structural swim setup. Perfect conditioning for those targeting endurance milestones or looking for sensory nerve calibration.",
            badge: "Safety Spotters On-Site"
        }
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleRSVP = (e) => {
        e.preventDefault();
        if (formData.name && formData.email) {
            setRsvpSubmitted(true);
        }
    };

    return (
        <main className="w-full relative text-stone-900 min-h-screen overflow-x-hidden pb-12">
            <Update />
            <div className="relative z-10">

                {/* =======================================================
            SECTION 1: EDITORIAL HEADER
           ======================================================= */}
                <section className="max-w-7xl mx-auto pt-5 pb-12 px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-b border-[#856d56]/20 pb-12">
                        <div className="lg:col-span-8 space-y-6">
                            <span className="text-[11px] uppercase tracking-[0.5em] text-[#553a21] font-bold block">
                                Community Movement
                            </span>
                            <h1 className="text-4xl sm:text-7xl font-serif font-light text-[#1a2d42] leading-[1.05] tracking-tight">
                                Purls Runs & <br />
                                <span className="italic text-[#573f29] font-light">Open Water Swims</span>
                            </h1>
                            <p className="text-stone-700 font-serif text-base md:text-xl max-w-2xl leading-relaxed mt-4">
                                Movement belongs to the collective. Every single week, we host free, non-competitive running and open-water swimming assemblies designed to build raw endurance, metabolic safety, and mental clarity.
                            </p>
                        </div>

                        {/* Quick Context Stats Sidebar */}
                        <div className="lg:col-span-4 border border-[#856d56]/20 bg-white/40 backdrop-blur-md p-6 rounded-sm space-y-4">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#856d56] block border-b border-[#856d56]/10 pb-2">
                                Logistics Summary
                            </span>
                            <div className="space-y-3 font-serif text-xs text-stone-700">
                                <div className="flex justify-between"><span className="text-stone-800 font-mono text-[10px] uppercase">Admission:</span> <strong className="text-emerald-700">100% Free</strong></div>
                                <div className="flex justify-between"><span className="text-stone-800 font-mono text-[10px] uppercase">Frequency:</span> <span>Weekly Recurring</span></div>
                                <div className="flex justify-between"><span className="text-stone-800 font-mono text-[10px] uppercase">Requirements:</span> <span>Bright Swim Caps / Running Gear</span></div>
                                <div className="flex justify-between"><span className="text-stone-800 font-mono text-[10px] uppercase">Governance:</span> <span>Fully Insured & Coached</span></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =======================================================
            SECTION 2: THE WEEKLY SCHEDULE ROUTINES
           ======================================================= */}
                <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {events.map((event) => (
                            <div
                                key={event.id}
                                className="bg-white/30 backdrop-blur-xs border border-stone-200 p-6 sm:p-10 rounded-xs flex flex-col justify-between space-y-8 group hover:border-[#856d56]/30 transition-all duration-300 shadow-xs"
                            >
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center border-b border-stone-200/60 pb-3">
                                        <span className="font-mono text-xs text-[#856d56] uppercase tracking-[0.25em] font-bold">
                                            {event.type}
                                        </span>
                                        <span className="bg-[#1a2d42]/5 text-[#1a2d42] font-mono text-[9px] tracking-wider uppercase py-0.5 px-2 rounded-full">
                                            {event.id}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl sm:text-3xl font-serif font-light text-[#1a2d42] group-hover:text-[#856d56] transition-colors">
                                        {event.title}
                                    </h3>

                                    <div className="space-y-2 pt-2">
                                        <div className="flex items-start gap-2 text-xs font-serif text-stone-800">
                                            <span className="text-stone-800 font-mono text-[10px] uppercase w-24 shrink-0">Timeline:</span>
                                            <span className="font-medium">{event.schedule}</span>
                                        </div>
                                        <div className="flex items-start gap-2 text-xs font-serif text-stone-700">
                                            <span className="text-stone-800 font-mono text-[10px] uppercase w-24 shrink-0">Meeting At:</span>
                                            <span className="italic">{event.meetingPoint}</span>
                                        </div>
                                        <div className="flex items-start gap-2 text-xs font-serif text-stone-600">
                                            <span className="text-stone-800 font-mono text-[10px] uppercase w-24 shrink-0">Parameters:</span>
                                            <span>{event.pace}</span>
                                        </div>
                                    </div>

                                    <p className="text-xs font-serif text-stone-500 leading-relaxed pt-3">
                                        {event.description}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#856d56] bg-[#856d56]/5 py-1 px-3 rounded-xs border border-[#856d56]/10">
                                        {event.badge}
                                    </span>
                                    <a
                                        href="#rsvp-portal"
                                        className="text-xs font-mono tracking-wider uppercase text-[#1a2d42] group-hover:text-[#856d56] group-hover:translate-x-1 transition-all"
                                    >
                                        Register Spot →
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* =======================================================
            SECTION 3: MINIMALIST RSVP FORM PORTAL
           ======================================================= */}
                <section id="rsvp-portal" className="max-w-4xl mx-auto px-4 py-16 mt-8">
                    <div className="bg-white/40 backdrop-blur-md border border-[#856d56]/15 p-8 sm:p-12 rounded-sm space-y-6 shadow-xs">

                        <div className="text-center space-y-2">
                            <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#856d56] block">Safety Manifest</span>
                            <h3 className="text-2xl sm:text-4xl font-serif font-light text-[#1a2d42]">Log Your Weekly Attendance</h3>
                            <p className="text-stone-600 font-serif text-xs max-w-md mx-auto leading-relaxed">
                                Attendance is completely free. We ask that you register your attendance so our spotters can securely manage tracking and route refreshments.
                            </p>
                        </div>

                        <div className="w-12 h-[1px] bg-stone-200 mx-auto my-4" />

                        {rsvpSubmitted ? (
                            <div className="bg-emerald-50/60 border border-emerald-200/80 p-6 rounded-xs text-center space-y-2 max-w-md mx-auto">
                                <span className="text-emerald-700 text-lg font-bold block">✓ Registration Secure</span>
                                <p className="font-serif text-stone-600 text-xs">
                                    Thank you for keeping our community metrics orderly, <strong>{formData.name}</strong>. We will drop an email notification detailing exact tidal coordinates if changes occur.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleRSVP} className="max-w-md mx-auto space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="block text-[9px] font-mono uppercase text-stone-800 tracking-wider">Your Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            placeholder="e.g. Alex Sterling"
                                            className="w-full bg-white/80 border border-stone-200 rounded-xs px-3 py-2.5 text-xs font-mono focus:outline-hidden focus:border-[#856d56]/60 transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="block text-[9px] font-mono uppercase text-stone-800 tracking-wider">Secure Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            placeholder="name@domain.com"
                                            className="w-full bg-white/80 border border-stone-200 rounded-xs px-3 py-2.5 text-xs font-mono focus:outline-hidden focus:border-[#856d56]/60 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="block text-[9px] font-mono uppercase text-stone-800 tracking-wider">Select Gathering</label>
                                    <select
                                        name="eventSelection"
                                        value={formData.eventSelection}
                                        onChange={handleInputChange}
                                        className="w-full bg-white/80 border border-stone-200 rounded-xs px-3 py-2.5 text-xs font-mono focus:outline-hidden focus:border-[#856d56]/60 transition-colors"
                                    >
                                        <option value="Both">Both (Saturday Run & Sunday Swim)</option>
                                        <option value="Run">Saturday Coastal Social Run Only</option>
                                        <option value="Swim">Sunday Sunrise Channel Deep Only</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-[#1a2d42] hover:bg-[#856d56] text-white font-mono text-xs uppercase tracking-widest py-3 rounded-xs transition-colors duration-300 mt-2 shadow-xs"
                                >
                                    Confirm Free Registry Entry
                                </button>
                            </form>
                        )}
                    </div>
                </section>

                {/* =======================================================
            SECTION 4: COMPLIANCE DISCLAIMER NOTICE
           ======================================================= */}
                <section className="max-w-3xl mx-auto px-4 py-8 text-center border-t border-[#856d56]/15">
                    <p className="text-[10px] font-mono tracking-wider text-stone-900 uppercase max-w-xl mx-auto leading-relaxed">
                        Safety Warning: Open-water exercises carry organic risk variables. Participants are expected to behave with absolute caution, possess baseline personal swim safety competency, and carefully follow team instructions.
                    </p>
                </section>

            </div>
        </main>
    );
}