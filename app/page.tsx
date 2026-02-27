import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <Hero />

      {/* Featured Collections Section Placeholder */}
      <section className="py-24 bg-background w-full">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <h2 className="text-4xl font-serif text-foreground mb-6">Our Philosophy</h2>
          <p className="text-foreground/80 font-sans text-lg mb-16 leading-relaxed">
            Sustainable fashion crafted with love. We believe in soft fabrics, playful designs & a healthier planet for our children.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-sage/20 flex items-center justify-center mb-6">
                <span className="text-sage font-serif text-3xl">🌱</span>
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">Sustainable</h3>
              <p className="text-foreground/70 text-sm">Gentle on the earth, gentle on skin.</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-clay/20 flex items-center justify-center mb-6">
                <span className="text-clay font-serif text-3xl">🧶</span>
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">Organic Fabrics</h3>
              <p className="text-foreground/70 text-sm">100% natural, breathable materials.</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-tan/50 flex items-center justify-center mb-6">
                <span className="text-foreground font-serif text-3xl">🤝</span>
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">Ethical Production</h3>
              <p className="text-foreground/70 text-sm">Crafted fairly by skilled human hands.</p>
            </div>
          </div>
        </div>
      </section>

      <FeaturedProducts />
      <Newsletter />
    </div>
  );
}
