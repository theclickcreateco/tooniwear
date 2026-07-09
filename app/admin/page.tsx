"use client";

import React, { useState, useEffect } from "react";
import { Plus, Trash2, Image as ImageIcon, CheckCircle, AlertCircle, ShoppingBag, FolderOpen, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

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

export default function AdminDashboard() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Form states
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("Rompers");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");
    
    // Gallery List builder states
    const [galleryUrl, setGalleryUrl] = useState("");
    const [gallery, setGallery] = useState<string[]>([]);
    
    // Details List builder states
    const [detailInput, setDetailInput] = useState("");
    const [details, setDetails] = useState<string[]>([]);

    // Submission states
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    // Fetch initial list to show dashboard stats
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await fetch("/api/products");
            if (res.ok) {
                const data = await res.json();
                setProducts(data);
            }
        } catch (error) {
            console.error("Failed to load products", error);
        } finally {
            setIsLoading(false);
        }
    };

    // Handlers for list builders
    const handleAddGallery = () => {
        if (galleryUrl && galleryUrl.startsWith("http")) {
            setGallery([...gallery, galleryUrl]);
            setGalleryUrl("");
        } else {
            alert("Please enter a valid image URL (starting with http/https)");
        }
    };

    const handleRemoveGallery = (idx: number) => {
        setGallery(gallery.filter((_, i) => i !== idx));
    };

    const handleAddDetail = () => {
        if (detailInput.trim()) {
            setDetails([...details, detailInput.trim()]);
            setDetailInput("");
        }
    };

    const handleRemoveDetail = (idx: number) => {
        setDetails(details.filter((_, i) => i !== idx));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage("");
        setSubmitSuccess(false);

        const numericPrice = parseFloat(price);
        if (isNaN(numericPrice) || numericPrice <= 0) {
            setErrorMessage("Please enter a valid positive price.");
            setIsSubmitting(false);
            return;
        }

        if (!image) {
            setErrorMessage("Main product image URL is required.");
            setIsSubmitting(false);
            return;
        }

        const productData = {
            name,
            price: numericPrice,
            category,
            description,
            image,
            gallery: gallery.length > 0 ? gallery : [image],
            details: details.length > 0 ? details : ["Ethically made in small batches", "Organic, breathable fabrics"]
        };

        try {
            const response = await fetch("/api/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(productData)
            });

            if (response.ok) {
                setSubmitSuccess(true);
                // Reset form
                setName("");
                setPrice("");
                setCategory("Rompers");
                setDescription("");
                setImage("");
                setGallery([]);
                setDetails([]);
                
                // Refresh stats
                fetchProducts();
            } else {
                const errData = await response.json();
                setErrorMessage(errData.error || "Failed to create product.");
            }
        } catch (error) {
            setErrorMessage("An unexpected network error occurred.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-background min-h-screen py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
                    <div>
                        <p className="text-sm font-sans tracking-widest text-clay uppercase mb-2">Backoffice</p>
                        <h1 className="text-4xl font-serif text-foreground">Product Management</h1>
                    </div>
                    <Link href="/shop" className="mt-4 md:mt-0 flex items-center text-sm font-medium text-clay hover:text-clay/80 transition-colors uppercase tracking-wider">
                        View Storefront <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                </div>

                {/* Dashboard Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white p-6 rounded-2xl border border-tan/30 shadow-sm flex items-center space-x-4">
                        <div className="w-12 h-12 bg-sage/10 rounded-full flex items-center justify-center text-sage">
                            <ShoppingBag className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-foreground/50 uppercase tracking-widest font-medium">Total Products</p>
                            <h3 className="text-2xl font-serif text-foreground font-bold">{isLoading ? "..." : products.length} Items</h3>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-tan/30 shadow-sm flex items-center space-x-4">
                        <div className="w-12 h-12 bg-clay/10 rounded-full flex items-center justify-center text-clay">
                            <FolderOpen className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-foreground/50 uppercase tracking-widest font-medium">Categories</p>
                            <h3 className="text-2xl font-serif text-foreground font-bold">
                                {isLoading ? "..." : new Set(products.map(p => p.category)).size} Unique
                            </h3>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-tan/30 shadow-sm flex items-center space-x-4">
                        <div className="w-12 h-12 bg-tan/40 rounded-full flex items-center justify-center text-foreground">
                            <ImageIcon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs text-foreground/50 uppercase tracking-widest font-medium">Latest Upload</p>
                            <h3 className="text-sm font-serif text-foreground font-bold truncate max-w-[200px]">
                                {isLoading ? "..." : products.length > 0 ? products[products.length - 1].name : "None"}
                            </h3>
                        </div>
                    </div>
                </div>

                {/* Work Area Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Upload Form (Left Column - 2 spans) */}
                    <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-tan/30 shadow-sm">
                        <h2 className="text-2xl font-serif text-foreground mb-6 pb-4 border-b border-tan/20">Upload New Product</h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {/* Name */}
                                <div className="flex flex-col space-y-2">
                                    <label htmlFor="prod-name" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Product Name</label>
                                    <input
                                        id="prod-name"
                                        type="text"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="e.g. Linen Sunsuit"
                                        className="bg-background border border-tan/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clay font-sans transition-colors text-foreground"
                                    />
                                </div>

                                {/* Price */}
                                <div className="flex flex-col space-y-2">
                                    <label htmlFor="prod-price" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Price (Rs.)</label>
                                    <input
                                        id="prod-price"
                                        type="number"
                                        required
                                        min="1"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        placeholder="e.g. 3200"
                                        className="bg-background border border-tan/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clay font-sans transition-colors text-foreground"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {/* Category */}
                                <div className="flex flex-col space-y-2">
                                    <label htmlFor="prod-category" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Category</label>
                                    <select
                                        id="prod-category"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="bg-background border border-tan/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clay font-sans cursor-pointer transition-colors text-foreground"
                                    >
                                        <option value="Rompers">Rompers</option>
                                        <option value="Dresses">Dresses</option>
                                        <option value="Sets">Sets</option>
                                        <option value="Tops">Tops</option>
                                        <option value="Bottoms">Bottoms</option>
                                        <option value="Outerwear">Outerwear</option>
                                    </select>
                                </div>

                                {/* Main Image */}
                                <div className="flex flex-col space-y-2">
                                    <label htmlFor="prod-image" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Main Image URL</label>
                                    <input
                                        id="prod-image"
                                        type="url"
                                        required
                                        value={image}
                                        onChange={(e) => setImage(e.target.value)}
                                        placeholder="https://images.unsplash.com/..."
                                        className="bg-background border border-tan/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clay font-sans transition-colors text-foreground"
                                    />
                                </div>
                            </div>

                            {/* Description */}
                            <div className="flex flex-col space-y-2">
                                <label htmlFor="prod-desc" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Product Description</label>
                                <textarea
                                    id="prod-desc"
                                    required
                                    rows={4}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Provide detailed description of fabrics, fit, and origin..."
                                    className="bg-background border border-tan/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clay font-sans transition-colors text-foreground resize-none"
                                />
                            </div>

                            {/* Gallery Image Builder */}
                            <div className="flex flex-col space-y-2">
                                <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Gallery Images (Optional)</label>
                                <div className="flex space-x-2">
                                    <input
                                        type="url"
                                        value={galleryUrl}
                                        onChange={(e) => setGalleryUrl(e.target.value)}
                                        placeholder="https://images.unsplash.com/... (add extra photos)"
                                        className="bg-background border border-tan/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clay font-sans flex-grow transition-colors text-foreground"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAddGallery}
                                        className="bg-tan/50 hover:bg-tan text-foreground/80 px-4 py-3 rounded-xl text-sm font-semibold transition-colors flex items-center space-x-1"
                                    >
                                        <Plus className="w-4 h-4" /> <span>Add</span>
                                    </button>
                                </div>

                                {/* Gallery Previews list */}
                                {gallery.length > 0 && (
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-3 p-3 bg-background/50 rounded-xl border border-tan/20">
                                        {gallery.map((url, idx) => (
                                            <div key={idx} className="relative aspect-[3/4] rounded-lg overflow-hidden border border-tan/30 group">
                                                <img src={url} alt="Gallery item" className="w-full h-full object-cover" />
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveGallery(idx)}
                                                    className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Details & Care Bullets Builder */}
                            <div className="flex flex-col space-y-2">
                                <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Details &amp; Care Bullet Points</label>
                                <div className="flex space-x-2">
                                    <input
                                        type="text"
                                        value={detailInput}
                                        onChange={(e) => setDetailInput(e.target.value)}
                                        placeholder="e.g. 100% Organic Linen, Machine wash cold..."
                                        className="bg-background border border-tan/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clay font-sans flex-grow transition-colors text-foreground"
                                        onKeyDown={(e) => { if(e.key === 'Enter') { e.preventDefault(); handleAddDetail(); } }}
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAddDetail}
                                        className="bg-tan/50 hover:bg-tan text-foreground/80 px-4 py-3 rounded-xl text-sm font-semibold transition-colors flex items-center space-x-1"
                                    >
                                        <Plus className="w-4 h-4" /> <span>Add</span>
                                    </button>
                                </div>

                                {/* Details List Display */}
                                {details.length > 0 && (
                                    <ul className="space-y-2 mt-3 p-3 bg-background/50 rounded-xl border border-tan/20 text-sm">
                                        {details.map((detail, idx) => (
                                            <li key={idx} className="flex justify-between items-center bg-white px-3 py-2 rounded-lg border border-tan/10 text-foreground/80">
                                                <span>{detail}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveDetail(idx)}
                                                    className="text-red-500 hover:text-red-700 p-1"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            {/* Actions / Success State alerts */}
                            <AnimatePresence>
                                {submitSuccess && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center space-x-2 text-green-600 bg-green-50 p-4 rounded-xl border border-green-200"
                                    >
                                        <CheckCircle className="w-5 h-5 shrink-0" />
                                        <span className="text-sm font-medium">Product uploaded successfully! Check the storefront to see it live.</span>
                                    </motion.div>
                                )}

                                {errorMessage && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center space-x-2 text-red-600 bg-red-50 p-4 rounded-xl border border-red-200"
                                    >
                                        <AlertCircle className="w-5 h-5 shrink-0" />
                                        <span className="text-sm font-medium">{errorMessage}</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-clay hover:bg-clay/90 text-white font-semibold py-4 rounded-xl text-sm uppercase tracking-widest shadow-md transition-colors flex justify-center items-center space-x-2 disabled:bg-clay/50"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        <span>Uploading...</span>
                                    </>
                                ) : (
                                    <span>Upload Product</span>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Live Preview (Right Column - 1 span) */}
                    <div className="bg-white rounded-3xl p-8 border border-tan/30 shadow-sm flex flex-col h-fit sticky top-28">
                        <h2 className="text-2xl font-serif text-foreground mb-6 pb-4 border-b border-tan/20">Live Preview</h2>
                        
                        <div className="flex flex-col rounded-2xl overflow-hidden border border-tan/20 bg-background/30 p-3">
                            {/* Image Preview */}
                            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-tan/10 mb-4 flex items-center justify-center">
                                {image ? (
                                    <img
                                        src={image}
                                        alt="Preview"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="flex flex-col items-center text-foreground/30">
                                        <ImageIcon className="w-12 h-12 mb-2" />
                                        <span className="text-xs font-medium">Image Preview</span>
                                    </div>
                                )}
                            </div>

                            {/* Details Preview */}
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-clay mb-1 font-semibold">{category || "Category"}</p>
                                <h3 className="font-serif text-lg text-foreground font-semibold truncate mb-2">{name || "Product Name"}</h3>
                                <p className="font-sans text-foreground/80 font-bold mb-3">{price ? `Rs. ${price}` : "Rs. 0"}</p>
                                <p className="text-xs text-foreground/60 line-clamp-3 mb-4 font-sans">{description || "No description provided yet."}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
