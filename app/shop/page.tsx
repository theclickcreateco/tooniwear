import Link from "next/link";

export const metadata = {
    title: "Shop All | Tooni Wear",
    description: "Browse our complete collection of sustainable children's clothing.",
};

export default function ShopPage() {
    const products = [
        {
            id: 1,
            name: "Sun-Kissed Romper",
            price: "Rs. 2800",
            category: "Rompers",
            image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=1475&ixlib=rb-4.0.3",
        },
        {
            id: 2,
            name: "Adventure Shorts",
            price: "Rs. 2200",
            category: "Bottoms",
            image: "https://images.unsplash.com/photo-1596870230751-eb104e0e84b8?auto=format&fit=crop&q=80&w=1587&ixlib=rb-4.0.3",
        },
        {
            id: 3,
            name: "Meadow Dress",
            price: "Rs. 3400",
            category: "Dresses",
            image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&q=80&w=1372&ixlib=rb-4.0.3",
        },
        {
            id: 4,
            name: "Linen Explorer Set",
            price: "Rs. 4500",
            category: "Sets",
            image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&q=80&w=1470&ixlib=rb-4.0.3",
        },
        {
            id: 5,
            name: "Organic Basic Tee",
            price: "Rs. 1800",
            category: "Tops",
            image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&q=80&w=1470&ixlib=rb-4.0.3",
        },
        {
            id: 6,
            name: "Cozy Knit Cardigan",
            price: "Rs. 4200",
            category: "Outerwear",
            image: "https://images.unsplash.com/photo-1626021272782-995a1bef154c?auto=format&fit=crop&q=80&w=1373&ixlib=rb-4.0.3",
        }
    ];

    return (
        <div className="bg-background min-h-screen py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Breadcrumbs and Title */}
                <div className="text-center mb-16">
                    <p className="text-sm font-sans tracking-widest text-clay uppercase mb-2">Shop</p>
                    <h1 className="text-4xl md:text-5xl font-serif text-foreground">All Products</h1>
                </div>

                {/* Filters and Sorting (Placeholder) */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-tan/30 pb-6">
                    <div className="flex space-x-6 overflow-x-auto w-full md:w-auto pb-4 md:pb-0 hide-scrollbar">
                        <button className="text-foreground tracking-widest uppercase font-semibold text-sm border-b-2 border-clay pb-1">All</button>
                        <button className="text-foreground/60 hover:text-foreground tracking-widest uppercase font-medium text-sm transition-colors">Rompers</button>
                        <button className="text-foreground/60 hover:text-foreground tracking-widest uppercase font-medium text-sm transition-colors">Dresses</button>
                        <button className="text-foreground/60 hover:text-foreground tracking-widest uppercase font-medium text-sm transition-colors">Sets</button>
                    </div>

                    <div className="mt-4 md:mt-0 flex items-center space-x-2 text-sm tracking-widest uppercase text-foreground/60 font-medium">
                        <span>Sort By:</span>
                        <select className="bg-transparent border-none outline-none font-semibold text-foreground cursor-pointer">
                            <option>Featured</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Newest</option>
                        </select>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {products.map((product) => (
                        <Link href={`/shop/${product.id}`} key={product.id} className="group flex flex-col cursor-pointer">
                            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl mb-4 bg-tan/20">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                                />
                                {/* Quick Add overlay */}
                                <div className="absolute inset-0 bg-transparent group-hover:bg-black/10 transition-colors flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 duration-300">
                                    <button className="bg-white/95 hover:bg-white text-foreground px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all">
                                        Quick Add
                                    </button>
                                </div>
                            </div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-clay mb-1">{product.category}</p>
                                    <h3 className="font-serif text-lg text-foreground font-medium">{product.name}</h3>
                                </div>
                                <p className="font-sans text-foreground/80 font-medium">{product.price}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
