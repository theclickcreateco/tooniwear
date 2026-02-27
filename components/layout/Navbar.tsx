"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingCart, Search, User, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { cartCount } = useCart();

    const navLinks = [
        { name: "Shop", href: "/shop" },
        { name: "Our Story", href: "/our-story" },
        { name: "Blog", href: "/blog" },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-tan/20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-24">
                    {/* Mobile Menu Button */}
                    <div className="flex md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-foreground p-2"
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>

                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="relative w-12 h-12 flex items-center justify-center">
                            <img
                                src="/TooniWear-Logo-01.svg"
                                alt="Tooni Wear Logo"
                                className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                            />
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-10 p-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium tracking-[0.2em] uppercase text-foreground/70 hover:text-clay transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Icons */}
                    <div className="flex items-center space-x-5">
                        <button className="text-foreground/70 hover:text-clay transition-colors p-2 hidden sm:block">
                            <Search className="w-5 h-5" />
                        </button>
                        <button className="text-foreground/70 hover:text-clay transition-colors p-2 hidden sm:block">
                            <User className="w-5 h-5" />
                        </button>
                        <Link href="/cart" className="text-foreground/70 hover:text-clay transition-colors p-2 relative">
                            <ShoppingCart className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-clay text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-40 bg-white md:hidden pt-24 px-6">
                    <div className="flex flex-col space-y-8 text-center bg-white">
                        <Link
                            href="/shop"
                            onClick={() => setIsMenuOpen(false)}
                            className="text-2xl font-serif text-foreground hover:text-clay transition-colors"
                        >
                            Shop
                        </Link>
                        <Link
                            href="/our-story"
                            onClick={() => setIsMenuOpen(false)}
                            className="text-2xl font-serif text-foreground hover:text-clay transition-colors"
                        >
                            Our Story
                        </Link>
                        <Link
                            href="/blog"
                            onClick={() => setIsMenuOpen(false)}
                            className="text-2xl font-serif text-foreground hover:text-clay transition-colors"
                        >
                            Blog
                        </Link>
                        <hr className="border-tan/20" />
                        <Link
                            href="/account"
                            onClick={() => setIsMenuOpen(false)}
                            className="text-lg font-sans text-foreground/60 hover:text-clay transition-colors"
                        >
                            Account
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
