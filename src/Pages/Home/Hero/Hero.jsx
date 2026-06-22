export default function Hero() {
    return (
        <section className="w-full min-h-[90vh] flex items-center justify-center relative overflow-hidden p-4 sm:p-6 md:p-8 select-none">

            {/* Main Focus Container - Kept the exact width scaling client approved */}
            <div className="relative text-center w-full max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl mx-auto flex flex-col items-center justify-center gap-6 h-fit z-10">

                {/* Main Logo Image */}
                <img
                    src="/Purls-Icon.png"
                    alt="Purls Logo"
                    className="w-full h-auto object-contain mix-blend-multiply"
                    style={{
                        filter: `
            drop-shadow(0.5px 0 0 rgba(90,62,38,0.5))
            drop-shadow(-0.5px 0 0 rgba(90,62,38,0.5))
            drop-shadow(0 0.5px 0 rgba(90,62,38,0.5))
            drop-shadow(0 -0.5px 0 rgba(90,62,38,0.5))
        `,
                    }}
                    draggable="false"
                />

                {/* Tagline Image */}
                <img
                    src="/Purls-Tag.png"
                    alt="Purls Tagline"
                    className="w-full h-auto object-contain mix-blend-multiply"
                    style={{
                        filter: `
            drop-shadow(1px 0 0 rgba(90,62,38,0.5))
            drop-shadow(-1px 0 0 rgba(90,62,38,0.5))
            drop-shadow(0 1px 0 rgba(90,62,38,0.5))
            drop-shadow(0 -1px 0 rgba(90,62,38,0.5))
        `,
                    }}
                    draggable="false"
                />
            </div>

        </section>
    );
}