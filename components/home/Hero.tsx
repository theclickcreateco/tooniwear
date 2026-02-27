import Link from "next/link";

export default function Hero() {
    return (
        <div className="relative w-full h-[80vh] min-h-[600px] overflow-hidden bg-tan flex items-center justify-center">
            {/* Background Image Container */}
            <div className="absolute inset-0 z-0">
                {/* We would use next/image here in production with remote pattern, for now using a highly aesthetic placeholder setup */}
                <div className="absolute inset-0 bg-black/20 z-10" />
                <img
                    src="https://images.unsplash.com/photo-1519689680058-324335c77eba?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                    alt="Children playing in a field"
                    className="w-full h-full object-cover object-center"
                />

                {/* Soft edge vignette to blend with natural borders */}
                <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.2)] z-10 pointer-events-none" />

                {/* Organic wavy top and bottom mask on the image itself, matching the design reference */}
                <div className="absolute top-0 left-0 w-full h-[10%] bg-gradient-to-b from-background to-transparent z-10" />
                <div className="absolute bottom-0 left-0 w-full h-[15%] bg-gradient-to-t from-background to-transparent z-10" />
            </div>

            <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
                <h1 className="text-white font-serif text-5xl md:text-6xl lg:text-7xl mb-6 font-medium drop-shadow-md">
                    Conscious Comfort for Little Explorers
                </h1>
                <p className="text-white/90 text-lg md:text-xl mb-10 font-sans max-w-2xl mx-auto drop-shadow">
                    Sustainable fashion crafted with love. We believe in soft fabrics, playful designs, and a healthier planet for our children.
                </p>

                <Link
                    href="/shop"
                    className="inline-flex items-center justify-center px-8 py-4 bg-clay/90 hover:bg-clay text-white text-sm font-semibold uppercase tracking-widest rounded-full transition-all hover:scale-105 hover:shadow-xl shadow-lg border border-white/20"
                >
                    Shop Summer Collection
                </Link>
            </div>

            {/* Decorative Wavy Divider at bottom */}
            <div className="absolute bottom-0 w-full overflow-hidden leading-none z-30">
                <svg fill="currentColor" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-[calc(100%+1.3px)] h-[80px] text-background">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C50,90,103.53,74.65,153.28,63.92,209.61,51.81,265.94,62.11,321.39,56.44Z"></path>
                </svg>
            </div>
        </div>
    );
}
