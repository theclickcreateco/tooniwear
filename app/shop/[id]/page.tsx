"use client";

import Link from "next/link";
import { use, useState } from "react";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const [selectedSize, setSelectedSize] = useState("");
    const [isAdded, setIsAdded] = useState(false);
    const { addItem } = useCart();

    // In a real app we'd fetch this based on params.id
    const product = {
        id: resolvedParams.id,
        name: "Sun-Kissed Romper",
        price: 2800,
        displayPrice: "Rs. 2800",
        category: "Rompers",
        description: "Crafted from a breathable, 100% organic linen blend, our Sun-Kissed Romper is designed for countless summer adventures. Featuring adjustable straps, coconut shell buttons, and a relaxed fit for ultimate comfort. Gentle on the earth, gentle on skin.",
        details: [
            "100% Organic Linen Blend",
            "Coconut shell buttons",
            "Ethically made in small batches",
            "Machine wash cold, tumble dry low"
        ],
        image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=1475&ixlib=rb-4.0.3",
        gallery: [
            "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=1475&ixlib=rb-4.0.3",
            "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&q=80&w=1470&ixlib=rb-4.0.3"
        ]
    };

    const handleAddToCart = () => {
        if (!selectedSize) return;
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            size: selectedSize,
            image: product.image
        });

        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <div className="bg-background min-h-[80vh] py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

                {/* Breadcrumbs */}
                <div className="flex items-center space-x-2 text-sm text-foreground/60 mb-10 font-sans uppercase tracking-widest">
                    <Link href="/shop" className="hover:text-foreground transition-colors flex items-center">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
                    </Link>
                    <span className="hidden md:flex items-center">
                        <ChevronRight className="w-4 h-4 mx-2" />
                        <span>{product.category}</span>
                        <ChevronRight className="w-4 h-4 mx-2" />
                        <span className="text-foreground font-semibold">{product.name}</span>
                    </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Image Gallery */}
                    <div className="flex flex-col-reverse md:flex-row gap-4">
                        <div className="flex flex-row md:flex-col gap-4 overflow-x-auto md:w-24 shrink-0">
                            {product.gallery.map((img, idx) => (
                                <button key={idx} className={`relative aspect-[3/4] w-20 md:w-full rounded-xl overflow-hidden ${idx === 0 ? 'ring-2 ring-clay' : 'opacity-70 hover:opacity-100'} transition-all`}>
                                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                        <div className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden bg-tan/20">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover object-center" />
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col pt-4 md:pt-10">
                        <p className="text-sm uppercase tracking-widest text-clay mb-3">{product.category}</p>
                        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4">{product.name}</h1>
                        <p className="text-2xl font-sans text-foreground/80 mb-8">{product.displayPrice}</p>

                        <p className="text-foreground/80 font-sans leading-relaxed mb-10">
                            {product.description}
                        </p>

                        {/* Sizes */}
                        <div className="mb-10">
                            <div className="flex justify-between items-center mb-4 text-sm tracking-widest uppercase text-foreground">
                                <span className="font-semibold">Size</span>
                                <button className="underline decoration-clay/40 hover:decoration-clay underline-offset-4 text-foreground/70 transition-colors">Size Guide</button>
                            </div>
                            <div className="grid grid-cols-4 gap-4">
                                {['0-3M', '3-6M', '6-12M', '12-18M'].map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`py-3 border rounded-xl text-center text-sm font-sans font-medium transition-colors ${selectedSize === size ? 'border-clay bg-clay text-white' : 'border-tan/40 text-foreground hover:border-clay hover:bg-clay/5'}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Add to Cart */}
                        <button
                            onClick={handleAddToCart}
                            disabled={!selectedSize || isAdded}
                            className={`w-full py-5 rounded-full uppercase tracking-widest font-semibold text-sm shadow-md transition-all mb-12 ${isAdded
                                ? 'bg-sage text-white scale-[1.02]'
                                : selectedSize
                                    ? 'bg-clay hover:bg-clay/90 text-white hover:scale-[1.02]'
                                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                }`}
                        >
                            {isAdded ? '✓ Added to Cart!' : selectedSize ? 'Add to Cart' : 'Select a Size'}
                        </button>

                        {/* Details Accordion (Static for now) */}
                        <div className="border-t border-tan/30 pt-8">
                            <h3 className="font-serif text-xl text-foreground mb-4">Details & Care</h3>
                            <ul className="list-disc list-inside text-foreground/80 space-y-2 font-sans">
                                {product.details.map((detail, idx) => (
                                    <li key={idx}>{detail}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
