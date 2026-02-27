import Link from "next/link";

export default function OurStory() {
    return (
        <div className="bg-background min-h-screen py-24">
            <div className="container mx-auto px-4 max-w-4xl text-center">
                <p className="text-sm font-sans tracking-widest text-clay uppercase mb-4">Our Journey</p>
                <h1 className="text-5xl md:text-6xl font-serif text-foreground mb-12">The Tooni Wear Story</h1>

                <div className="aspect-[16/9] w-full bg-tan/20 rounded-3xl overflow-hidden mb-16 shadow-lg">
                    <img
                        src="https://images.unsplash.com/photo-1544365851-d409ed9498cc?auto=format&fit=crop&q=80&w=2070"
                        alt="Quality fabrics"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="space-y-8 text-lg text-foreground/80 font-sans leading-relaxed text-justify">
                    <p>
                        Tooni Wear was born from a simple observation: children deserve clothing that is as soft and pure as their curiosity.
                        As parents, we struggled to find outfits that combined modern Pakistani aesthetics with sustainable, healthy fabrics.
                    </p>
                    <p>
                        We set out to create a brand that honors our heritage while looking forward to a greener future.
                        Every stitch in a Tooni Wear garment is a promise of quality, comfort, and consciousness.
                    </p>
                    <p>
                        Our collections are crafted in small batches, ensuring that every piece receives the attention it deserves.
                        By choosing organic blends and supporting local ethical production, we ensure that the world our children
                        inherit is as beautiful as the clothes they wear.
                    </p>
                </div>

                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-8 bg-white rounded-2xl shadow-sm border border-tan/10">
                        <h3 className="font-serif text-xl mb-3 text-sage">Ethical</h3>
                        <p className="text-sm">Fair wages and safe environments for all our makers.</p>
                    </div>
                    <div className="p-8 bg-white rounded-2xl shadow-sm border border-tan/10">
                        <h3 className="font-serif text-xl mb-3 text-clay">Organic</h3>
                        <p className="text-sm">Only the softest, chemical-free natural fibers.</p>
                    </div>
                    <div className="p-8 bg-white rounded-2xl shadow-sm border border-tan/10">
                        <h3 className="font-serif text-xl mb-3 text-sage">Timeless</h3>
                        <p className="text-sm">Designs made to last and be passed down.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
