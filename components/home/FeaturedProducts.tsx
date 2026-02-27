"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

export default function FeaturedProducts() {
    const products = [
        {
            id: 1,
            name: "Sun-Kissed Romper",
            price: "Rs. 2800",
            image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=1475&ixlib=rb-4.0.3",
        },
        {
            id: 2,
            name: "Adventure Shorts",
            price: "Rs. 2200",
            image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=1470&ixlib=rb-4.0.3",
        },
        {
            id: 3,
            name: "Meadow Dress",
            price: "Rs. 3400",
            image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&q=80&w=1372&ixlib=rb-4.0.3",
        }
    ];

    return (
        <section className="py-24 bg-[#F7F3ED] w-full border-t border-tan/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                <div className="text-center mb-16 relative">
                    <h2 className="text-3xl md:text-4xl font-serif text-foreground uppercase tracking-widest inline-block bg-[#F7F3ED] px-8 relative z-10">
                        Summer Essentials
                    </h2>
                    <div className="absolute top-1/2 left-0 w-full h-px bg-tan -z-0"></div>
                </div>

                {/* Featured Large Product Banner */}
                <div className="w-full h-[50vh] min-h-[400px] mb-12 rounded-3xl overflow-hidden relative shadow-lg group">
                    <img
                        src="https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&q=80&w=1470&ixlib=rb-4.0.3"
                        alt="Summer Collection Overview"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                        <div className="text-white">
                            <h3 className="font-serif text-3xl font-medium mb-2 drop-shadow-md">Linen Essentials</h3>
                            <p className="font-sans text-sm tracking-widest uppercase drop-shadow">New Arrivals</p>
                        </div>
                        <Link href="/shop" className="bg-white/90 hover:bg-white text-foreground px-6 py-3 rounded-full text-sm font-semibold uppercase tracking-widest shadow-lg transition-all">
                            Shop Collection
                        </Link>
                    </div>
                </div>

                {/* Product Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group flex flex-col p-4 border border-tan/20">
                            <Link href={`/shop/${product.id}`} className="block relative aspect-square overflow-hidden rounded-2xl mb-4 bg-tan/20">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                                />
                            </Link>
                            <div className="flex justify-between items-center px-2 pb-2">
                                <div>
                                    <h4 className="font-serif text-lg text-foreground font-medium">{product.name}</h4>
                                    <p className="font-sans text-clay font-semibold">{product.price}</p>
                                </div>
                                <Link
                                    href={`/shop/${product.id}`}
                                    className="h-10 w-10 rounded-full bg-sage/20 text-sage hover:bg-sage hover:text-white flex items-center justify-center transition-colors"
                                >
                                    <Plus className="w-5 h-5" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link href="/shop" className="inline-block border-2 border-clay text-clay hover:bg-clay hover:text-white px-8 py-3 rounded-full text-sm font-semibold uppercase tracking-widest transition-colors font-sans">
                        View All Products
                    </Link>
                </div>
            </div>
        </section>
    );
}
