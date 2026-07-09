"use client";

import Link from "next/link";
import { use, useState, useEffect } from "react";
import { ChevronRight, ArrowLeft, Loader2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    description: string;
    details: string[];
    image: string;
    gallery: string[];
}

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [isAdded, setIsAdded] = useState(false);
    const { addItem } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`/api/products/${resolvedParams.id}`);
                if (res.ok) {
                    const data = await res.json();
                    setProduct(data);
                } else {
                    setError("Product not found");
                }
            } catch (err) {
                setError("Failed to load product details.");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [resolvedParams.id]);

    const handleAddToCart = () => {
        if (!product || !selectedSize) return;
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

    if (loading) {
        return (
            <div className="bg-background min-h-[80vh] flex flex-col justify-center items-center">
                <Loader2 className="w-10 h-10 animate-spin text-clay mb-4" />
                <p className="text-foreground/60 tracking-wider text-sm font-sans font-medium uppercase">Loading product...</p>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="bg-background min-h-[80vh] flex flex-col justify-center items-center text-center px-4">
                <h1 className="text-3xl font-serif text-foreground mb-4">Oops! Product Not Found</h1>
                <p className="text-foreground/70 mb-8 max-w-md font-sans">The product you are looking for might have been removed or is temporarily unavailable.</p>
                <Link href="/shop" className="bg-clay hover:bg-clay/90 text-white font-semibold px-8 py-4 rounded-full text-xs uppercase tracking-widest shadow-md transition-all flex items-center">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
                </Link>
            </div>
        );
    }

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
                        <p className="text-2xl font-sans text-foreground/80 mb-8">Rs. {product.price}</p>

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
