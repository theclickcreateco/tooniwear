"use client";

export default function Newsletter() {
    return (
        <section className="relative py-32 bg-[#A0AF91] flex items-center justify-center overflow-hidden">
            {/* Decorative Wavy Divider at top */}
            <div className="absolute top-0 w-full overflow-hidden leading-none z-10 rotate-180">
                <svg fill="currentColor" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-[calc(100%+1.3px)] h-[60px] text-background">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C50,90,103.53,74.65,153.28,63.92,209.61,51.81,265.94,62.11,321.39,56.44Z"></path>
                </svg>
            </div>

            <div className="container mx-auto px-4 z-20">
                <div className="max-w-3xl mx-auto text-center bg-white/10 backdrop-blur-sm p-12 rounded-3xl border border-white/20 shadow-xl">

                    <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">
                        Be Part of the Journey
                    </h2>
                    <p className="text-white/90 text-lg mb-8 font-sans">
                        Get exclusive offers, early access to new collections, and parenting tips from Tooni Wear.
                    </p>

                    <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="flex-grow px-6 py-4 rounded-full bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-clay placeholder:text-foreground/50 font-sans tracking-wide"
                            required
                        />
                        <button
                            type="submit"
                            className="px-8 py-4 bg-clay hover:bg-clay/90 text-white font-semibold uppercase tracking-widest rounded-full transition-transform hover:scale-105 shadow-md"
                        >
                            Sign Up
                        </button>
                    </form>

                    <p className="text-white/60 text-xs mt-6 tracking-wide">
                        By signing up, you agree to our Terms of Service and Privacy Policy. Unsubscribe anytime.
                    </p>
                </div>
            </div>
        </section>
    );
}
