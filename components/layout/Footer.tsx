import Link from "next/link";
import { Facebook, Twitter, Instagram, PinIcon as Pinterest } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#8B9A7D] text-white py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between">
                    <div className="flex space-x-6 mb-6 md:mb-0 text-sm font-medium tracking-widest">
                        <Link href="/about" className="hover:text-cream transition-opacity opacity-90 hover:opacity-100 uppercase">About Us</Link>
                        <Link href="/shop" className="hover:text-cream transition-opacity opacity-90 hover:opacity-100 uppercase">Shop</Link>
                        <Link href="/blog" className="hover:text-cream transition-opacity opacity-90 hover:opacity-100 uppercase">Blog</Link>
                    </div>

                    <div className="mb-6 md:mb-0">
                        <h2 className="font-serif text-3xl font-bold tracking-tight">Tooni Wear<span className="text-sm align-top">&trade;</span></h2>
                    </div>

                    <div className="flex space-x-6 text-sm font-medium tracking-widest">
                        <Link href="/faq" className="hover:text-cream transition-opacity opacity-90 hover:opacity-100 uppercase">FAQ</Link>
                        <Link href="/contact" className="hover:text-cream transition-opacity opacity-90 hover:opacity-100 uppercase">Contact</Link>
                        <div className="flex space-x-4 items-center">
                            <a href="#" className="hover:text-cream transition-opacity opacity-90 hover:opacity-100"><Facebook className="w-4 h-4" /></a>
                            <a href="#" className="hover:text-cream transition-opacity opacity-90 hover:opacity-100"><Instagram className="w-4 h-4" /></a>
                            <a href="#" className="hover:text-cream transition-opacity opacity-90 hover:opacity-100"><Pinterest className="w-4 h-4" /></a>
                        </div>
                    </div>
                </div>

                <p className="text-foreground/60 text-sm font-sans mt-12 text-center">
                    &copy; {new Date().getFullYear()} Tooni Wear. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
