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

                <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/70 space-y-4 md:space-y-0">
                    <div className="flex flex-col md:flex-row items-center md:space-x-4 space-y-2 md:space-y-0">
                        <span className="text-white/80">&copy; {new Date().getFullYear()} Tooni Wear. All rights reserved.</span>
                        <span className="hidden md:inline text-white/30">|</span>
                        <span>
                            Website by{" "}
                            <a
                                href="https://www.cnitsolutions.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white hover:text-tan transition-colors underline underline-offset-4"
                            >
                                CN IT Solutions
                            </a>
                        </span>
                        <span>
                            Powered by{" "}
                            <a
                                href="https://www.cinorium.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white hover:text-tan transition-colors underline underline-offset-4"
                            >
                                Cinorium
                            </a>
                        </span>
                    </div>

                    <div className="flex space-x-6">
                        <Link href="/privacy-policy" className="hover:text-white transition-colors uppercase tracking-wider text-[10px]">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors uppercase tracking-wider text-[10px]">Terms</Link>
                        <Link href="/return-policy" className="hover:text-white transition-colors uppercase tracking-wider text-[10px]">Return Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

