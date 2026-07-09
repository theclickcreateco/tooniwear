"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, ChevronDown, Check } from "lucide-react";
import { Product } from "@/lib/products";

interface ShopContentProps {
    products: Product[];
}

export default function ShopContent({ products }: ShopContentProps) {
    const { addItem } = useCart();
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [sortBy, setSortBy] = useState("Featured");
    const [addedProductId, setAddedProductId] = useState<string | null>(null);

    // Get unique categories dynamically
    const categories = ["All", ...Array.from(new Set(products.map((p) => p.category))).sort()];

    // Filter products
    const filteredProducts = products.filter((product) => {
        if (selectedCategory === "All") return true;
        return product.category.toLowerCase() === selectedCategory.toLowerCase();
    });

    // Sort products
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortBy === "Price: Low to High") {
            return a.price - b.price;
        }
        if (sortBy === "Price: High to Low") {
            return b.price - a.price;
        }
        if (sortBy === "Newest") {
            return parseInt(b.id) - parseInt(a.id);
        }
        // "Featured" / default (original order)
        return 0;
    });

    const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
        e.preventDefault();
        e.stopPropagation();
        
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            size: "1Y", // Default size since no size selector exists on grid page
            image: product.image
        });

        setAddedProductId(product.id);
        setTimeout(() => setAddedProductId(null), 2000);
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header Breadcrumbs and Title */}
            <div className="text-center mb-16">
                <p className="text-sm font-sans tracking-widest text-clay uppercase mb-2">Shop</p>
                <h1 className="text-4xl md:text-5xl font-serif text-foreground">All Products</h1>
            </div>

            {/* Filters and Sorting */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-tan/30 pb-6 gap-4">
                {/* Categories Tabs */}
                <div className="flex space-x-2 md:space-x-4 overflow-x-auto w-full md:w-auto pb-4 md:pb-0 hide-scrollbar scroll-smooth">
                    {categories.map((category) => {
                        const isActive = selectedCategory === category;
                        return (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`relative px-4 py-2 text-xs md:text-sm tracking-widest uppercase font-medium transition-colors duration-300 rounded-full ${
                                    isActive ? "text-white animate-pulse-once" : "text-foreground/60 hover:text-foreground"
                                }`}
                            >
                                <span className="relative z-10">{category}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeCategory"
                                        className="absolute inset-0 bg-clay rounded-full"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Sorting Select */}
                <div className="w-full md:w-auto flex items-center justify-end space-x-2 text-sm tracking-widest uppercase text-foreground/60 font-medium">
                    <span>Sort By:</span>
                    <div className="relative inline-block">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="appearance-none bg-white/50 border border-tan/30 rounded-xl py-2 pl-4 pr-10 outline-none font-semibold text-foreground cursor-pointer transition-all hover:bg-white focus:border-clay"
                        >
                            <option>Featured</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Newest</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/60 pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* Products Grid */}
            <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
            >
                <AnimatePresence mode="popLayout">
                    {sortedProducts.map((product) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            key={product.id}
                        >
                            <Link href={`/shop/${product.id}`} className="group flex flex-col cursor-pointer h-full">
                                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl mb-4 bg-tan/20">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                                    />
                                    {/* Quick Add overlay */}
                                    <div className="absolute inset-0 bg-transparent group-hover:bg-black/10 transition-colors flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 duration-300">
                                        <button
                                            onClick={(e) => handleQuickAdd(e, product)}
                                            className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all ${
                                                addedProductId === product.id
                                                    ? "bg-sage text-white"
                                                    : "bg-white/95 hover:bg-white text-foreground"
                                            }`}
                                        >
                                            {addedProductId === product.id ? (
                                                <>
                                                    <Check className="w-4 h-4" />
                                                    Added!
                                                </>
                                            ) : (
                                                <>
                                                    <ShoppingBag className="w-4 h-4" />
                                                    Quick Add
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                                <div className="flex justify-between items-start mt-auto">
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-clay mb-1">{product.category}</p>
                                        <h3 className="font-serif text-lg text-foreground font-medium">{product.name}</h3>
                                    </div>
                                    <p className="font-sans text-foreground/80 font-medium">Rs. {product.price}</p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
            
            {sortedProducts.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-foreground/60 tracking-wider">No products found in this category.</p>
                </div>
            )}
        </div>
    );
}
