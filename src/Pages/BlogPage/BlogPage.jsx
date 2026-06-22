import { useState } from "react";
import Update from "../../Common/Update/Update";

export default function BlogPage() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const categories = ["All", "Somatic Science", "Botanical Chemistry", "Biomechanical Habits", "Aesthetic Architecture"];

    // 1. Featured Article (The Hero Spotlight)
    const featuredPost = {
        id: "VOL-09",
        category: "Somatic Science",
        title: "The Architecture of Rest: How Fascial Release Resets the Parasympathetic Nervous System",
        excerpt: "An in-depth inquiry into structural kinetic pathways, chronic cortisol depletion, and the biometric evidence behind rhythmic tissue manipulation.",
        date: "June 2026",
        readTime: "7 Min Read",
        img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80",
        author: "Claudia Purley"
    };

    // 2. Journal Feed (The Asymmetric Stream)
    const posts = [
        {
            id: "VOL-08",
            category: "Botanical Chemistry",
            title: "Volatile Terpenes: Deconstructing Clinical Aromatherapy's Impact on Cognitive Load",
            excerpt: "Analyzing the blood-brain barrier pathway of organic botanical volatiles and their measurable efficacy in mitigating high-stress neural patterns.",
            date: "May 2026",
            readTime: "5 Min Read",
            img: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=600&q=80",
            aspect: "aspect-square"
        },
        {
            id: "VOL-07",
            category: "Biomechanical Habits",
            title: "Kinetic Alignment Errors in High-Cadence Indoor Cycling Routes",
            excerpt: "How minor lateral knee shifts during threshold intervals produce persistent myofascial hip imbalances, and the remedial programming required to reverse it.",
            date: "May 2026",
            readTime: "6 Min Read",
            img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
            aspect: "aspect-[3/4]"
        },
        {
            id: "VOL-06",
            category: "Aesthetic Architecture",
            title: "The Symmetry Blueprint: Framing Facial Muscle Anatomy with Precision Styling",
            excerpt: "Moving beyond surface cosmetology to analyze how underlying structural dermal mapping dictates natural eyebrow and lash line framing rules.",
            date: "April 2026",
            readTime: "4 Min Read",
            img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
            aspect: "aspect-[4/5]"
        },
        {
            id: "VOL-05",
            category: "Somatic Science",
            title: "Ayurvedic Marmas & Modern Cranial Neurology: Where Tradition Intersects Biometrics",
            excerpt: "Bridging the gap between traditional Indian Head Massage energy lines and modern clinical pathways governing occipital tension distribution.",
            date: "March 2026",
            readTime: "8 Min Read",
            img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80",
            aspect: "aspect-square"
        },
        {
            id: "VOL-04",
            category: "Biomechanical Habits",
            title: "Acceleration Vibration Mechanics: Maximizing Whole-Body Hypertrophic Response",
            excerpt: "A deep clinical dive into how controlled mechanical oscillations alter soft tissue motor recruitment metrics during targeted compound load sessions.",
            date: "February 2026",
            readTime: "5 Min Read",
            img: "https://images.unsplash.com/photo-1594882645126-14020914d58d?auto=format&fit=crop&w=600&q=80",
            aspect: "aspect-[4/3]"
        }
    ];

    // Filtering Logic
    const filteredPosts = selectedCategory === "All"
        ? posts
        : posts.filter(post => post.category === selectedCategory);

    return (
        <main className="w-full relative text-stone-900 min-h-screen overflow-x-hidden pb-12">
            <Update />
            <div className="relative z-10">

                {/* =======================================================
            SECTION 1: JOURNAL HEADER
           ======================================================= */}
                <section className="max-w-7xl mx-auto pt-5 pb-10 px-4 md:px-8">
                    <div className="border-b border-[#856d56]/20 pb-8 space-y-4">
                        <span className="text-[11px] uppercase tracking-[0.5em] text-[#4e3a27] font-bold block">
                            The Ledger
                        </span>
                        <h1 className="text-4xl sm:text-7xl font-serif font-light text-[#1a2d42] leading-none tracking-tight">
                            Purls <span className="italic text-[#58412c] font-light">Journal.</span>
                        </h1>
                    </div>
                </section>

                {/* =======================================================
            SECTION 2: FEATURED ESSAY (WIDESCREEN SPOTLIGHT)
           ======================================================= */}
                {selectedCategory === "All" && (
                    <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 mb-12">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group">

                            {/* Image Frame */}
                            <div className="lg:col-span-7 bg-stone-100 overflow-hidden border border-stone-200/60 shadow-xs relative aspect-[16/10] sm:aspect-[16/9]">
                                <img
                                    src={featuredPost.img}
                                    alt={featuredPost.title}
                                    className="w-full h-full object-cover filter brightness-[0.97] contrast-[1.01] grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-[1.01]"
                                />
                                <div className="absolute inset-0 bg-[#1a2d42]/5 group-hover:bg-transparent transition-colors duration-300" />
                                <div className="absolute top-4 left-4 bg-[#1a2d42] text-white font-mono text-[9px] tracking-widest uppercase py-1 px-2.5 rounded-xs">
                                    Featured Manifesto
                                </div>
                            </div>

                            {/* Text Context Frame */}
                            <div className="lg:col-span-5 space-y-4 lg:pl-4">
                                <div className="flex items-center gap-3 text-stone-800 font-mono text-[10px] tracking-widest uppercase">
                                    <span>{featuredPost.id}</span>
                                    <span>•</span>
                                    <span className="text-[#4d3926] font-bold">{featuredPost.category}</span>
                                </div>

                                <h2 className="text-2xl sm:text-4xl font-serif font-light text-[#1a2d42] leading-[1.2] group-hover:text-[#4e361f] transition-colors duration-300">
                                    {featuredPost.title}
                                </h2>

                                <p className="text-stone-600 font-serif text-sm leading-relaxed">
                                    {featuredPost.excerpt}
                                </p>

                                <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-[#856d56]/20 border border-[#856d56]/30 flex items-center justify-center text-[9px] font-serif font-bold text-[#856d56]">P</div>
                                        <span className="font-mono text-[11px] text-stone-700 uppercase tracking-wider">{featuredPost.author}</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-[10px] font-mono text-stone-400 uppercase tracking-wider">
                                        <span>{featuredPost.date}</span>
                                        <span>{featuredPost.readTime}</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </section>
                )}

                {/* =======================================================
            SECTION 3: CATEGORY NAV FILTER BAR
           ======================================================= */}
                <section className="max-w-7xl mx-auto px-4 md:px-8 py-6 sticky top-0 bg-white/70 backdrop-blur-md z-40 border-y border-[#856d56]/10 mb-12">
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                        <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest mr-4 hidden sm:inline">Index:</span>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`whitespace-nowrap px-4 py-1.5 text-xs font-mono uppercase tracking-widest rounded-full transition-all duration-300 border ${selectedCategory === cat
                                    ? "bg-[#1a2d42] border-transparent text-white"
                                    : "bg-transparent border-transparent text-stone-600 hover:text-[#856d56] hover:border-[#856d56]/20"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </section>

                {/* =======================================================
            SECTION 4: ASYMMETRIC JOURNAL LOG MASONRY STREAM
           ======================================================= */}
                <section className="max-w-7xl mx-auto px-4 md:px-8 py-4">
                    {filteredPosts.length === 0 ? (
                        <div className="text-center py-20 border border-dashed border-stone-200 rounded-xs">
                            <p className="font-serif text-stone-400 italic text-sm">No clinical publications logged under this segment index.</p>
                        </div>
                    ) : (
                        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-10">
                            {filteredPosts.map((post) => (
                                <article
                                    key={post.id}
                                    className="break-inside-avoid flex flex-col bg-white/30 backdrop-blur-xs border border-stone-200/60 p-4 rounded-xs group hover:border-[#856d56]/30 hover:shadow-xs transition-all duration-300"
                                >
                                    {/* Aspect ratio dynamically configured via object data metrics */}
                                    <div className={`w-full ${post.aspect} bg-stone-50 overflow-hidden border border-stone-200/50 relative shadow-inner mb-4`}>
                                        <img
                                            src={post.img}
                                            alt={post.title}
                                            className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.01] grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.02]"
                                        />
                                        <div className="absolute inset-0 bg-[#1a2d42]/5 group-hover:bg-transparent transition-colors duration-300" />

                                        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md border border-stone-200 py-0.5 px-2 rounded-xs">
                                            <span className="text-[9px] font-mono uppercase tracking-wider text-[#856d56] font-bold">
                                                {post.category}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="space-y-3 flex-1 flex flex-col justify-between">
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between text-[9px] font-mono text-stone-400 uppercase tracking-widest">
                                                <span>{post.id}</span>
                                                <span>{post.readTime}</span>
                                            </div>

                                            <h3 className="font-serif text-lg font-medium text-[#1a2d42] leading-snug group-hover:text-[#856d56] transition-colors duration-300">
                                                {post.title}
                                            </h3>

                                            <p className="font-serif text-xs text-stone-600 leading-relaxed">
                                                {post.excerpt}
                                            </p>
                                        </div>

                                        <div className="pt-4 border-t border-stone-200/60 flex items-center justify-between mt-2">
                                            <span className="font-mono text-[10px] text-stone-400 uppercase tracking-wider">
                                                {post.date}
                                            </span>
                                            <span className="font-mono text-[11px] text-[#1a2d42] font-bold opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                                                Read Entry →
                                            </span>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                {/* =======================================================
            SECTION 5: NEWSLETTER SYNDICATION ARCHIVE
           ======================================================= */}
                <section className="max-w-4xl mx-auto px-4 py-5 mt-16 border-t border-[#856d56]/20">
                    <div className="bg-white/40 backdrop-blur-md border border-[#856d56]/15 p-8 sm:p-12 rounded-sm text-center space-y-6 shadow-xs">
                        <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#856d56] block">Monograph Wire</span>
                        <h3 className="text-2xl sm:text-4xl font-serif font-light text-[#1a2d42]">Receive Clinical Abstracts</h3>
                        <p className="text-stone-600 font-serif text-sm max-w-md mx-auto leading-relaxed">
                            Join the private syndicate to receive quarterly digital transcripts surrounding anatomical science, dermal preservation, and functional rehabilitation reports.
                        </p>
                        <div className="max-w-md mx-auto pt-2">
                            <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
                                <input
                                    type="email"
                                    placeholder="Secure Email Address"
                                    className="flex-1 bg-white/80 border border-[#856d56]/20 rounded-xs px-4 py-2.5 text-xs font-mono focus:outline-hidden focus:border-[#856d56]/60 transition-colors"
                                />
                                <button className="bg-[#1a2d42] hover:bg-[#856d56] text-white font-mono text-xs uppercase tracking-widest px-6 py-2.5 rounded-xs transition-colors duration-300">
                                    Subscribe
                                </button>
                            </form>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}