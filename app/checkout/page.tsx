"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
    const [isGuest, setIsGuest] = useState(true);
    const [orderPlaced, setOrderPlaced] = useState(false);

    const { cart, subtotal, clearCart } = useCart();
    const shipping = cart.length > 0 ? 500 : 0;
    const total = subtotal + shipping;

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API Call
        setTimeout(() => {
            setOrderPlaced(true);
            clearCart();
        }, 800);
    };

    if (orderPlaced) {
        return (
            <div className="bg-[#F7F3ED] min-h-screen py-24 flex items-center justify-center">
                <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-lg text-center">
                    <CheckCircle2 className="w-20 h-20 text-sage mx-auto mb-6" />
                    <h1 className="font-serif text-3xl text-foreground mb-4">Order Confirmed!</h1>
                    <p className="text-foreground/70 mb-8 font-sans">
                        Thank you for your purchase. We will contact you shortly to confirm your Cash on Delivery order.
                    </p>
                    <div className="bg-tan/20 p-4 rounded-xl mb-8">
                        <p className="text-sm font-semibold text-foreground uppercase tracking-widest mb-1">Order Number</p>
                        <p className="text-xl font-mono text-clay">#TW-{Math.floor(100000 + Math.random() * 900000)}</p>
                    </div>
                    <Link href="/" className="block w-full bg-clay hover:bg-clay/90 text-white py-4 rounded-full uppercase tracking-widest font-semibold text-sm shadow-md transition-transform hover:scale-[1.02]">
                        Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="bg-[#F7F3ED] min-h-[80vh] flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-serif text-foreground mb-4">Nothing to checkout</h1>
                    <p className="text-foreground/60 mb-10 font-sans">Your cart is currently empty.</p>
                    <Link href="/shop" className="bg-clay text-white px-10 py-4 rounded-full uppercase tracking-widest font-bold text-sm shadow-lg hover:bg-clay/90 transition-all">
                        Go to Shop
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-[#F7F3ED] min-h-screen py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                <div className="flex items-center mb-10">
                    <Link href="/cart" className="text-sm uppercase tracking-widest text-foreground/60 hover:text-clay font-medium transition-colors flex items-center">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Return to Cart
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Form */}
                    <div className="lg:col-span-7 space-y-10">

                        {/* Auth vs Guest Switcher */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-serif text-2xl text-foreground">Contact Information</h2>
                                <div className="text-sm font-sans tracking-widest text-foreground/60">
                                    {isGuest ? "Checkout as Guest" : "Logged In"}
                                </div>
                            </div>

                            {isGuest && (
                                <p className="text-sm text-foreground/70 mb-6 font-sans">
                                    Already have an account? <Link href="/auth/signin" className="text-clay underline underline-offset-4 hover:text-clay/80 font-medium tracking-wide">Log in</Link> for a faster checkout.
                                </p>
                            )}

                            <input
                                type="email"
                                placeholder="Email Address"
                                defaultValue={isGuest ? "" : "customer@tooniwear.com"}
                                className="w-full px-4 py-3 rounded-xl border border-tan/50 focus:outline-none focus:ring-2 focus:ring-sage placeholder:text-foreground/40 font-inter mb-4"
                                required
                            />
                            <div className="flex items-center space-x-2">
                                <input type="checkbox" id="newsletter" className="rounded text-clay focus:ring-clay border-tan/50" defaultChecked />
                                <label htmlFor="newsletter" className="text-sm text-foreground/80 font-sans">Email me with news and offers</label>
                            </div>
                        </div>

                        <form id="checkout-form" onSubmit={handlePlaceOrder}>
                            <div className="bg-white p-8 rounded-3xl shadow-sm mb-10">
                                <h2 className="font-serif text-2xl text-foreground mb-6">Shipping Address</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="First Name" className="w-full px-4 py-3 rounded-xl border border-tan/50 focus:outline-none focus:ring-2 focus:ring-sage placeholder:text-foreground/40 font-inter" required />
                                    <input type="text" placeholder="Last Name" className="w-full px-4 py-3 rounded-xl border border-tan/50 focus:outline-none focus:ring-2 focus:ring-sage placeholder:text-foreground/40 font-inter" required />
                                    <input type="text" placeholder="Address" className="w-full px-4 py-3 rounded-xl border border-tan/50 focus:outline-none focus:ring-2 focus:ring-sage placeholder:text-foreground/40 font-inter col-span-2" required />
                                    <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full px-4 py-3 rounded-xl border border-tan/50 focus:outline-none focus:ring-2 focus:ring-sage placeholder:text-foreground/40 font-inter col-span-2" />
                                    <input type="text" placeholder="City" className="w-full px-4 py-3 rounded-xl border border-tan/50 focus:outline-none focus:ring-2 focus:ring-sage placeholder:text-foreground/40 font-inter col-span-2 sm:col-span-1" required />
                                    <input type="text" placeholder="Postal Code" className="w-full px-4 py-3 rounded-xl border border-tan/50 focus:outline-none focus:ring-2 focus:ring-sage placeholder:text-foreground/40 font-inter col-span-2 sm:col-span-1" required />
                                    <input type="tel" placeholder="Phone" className="w-full px-4 py-3 rounded-xl border border-tan/50 focus:outline-none focus:ring-2 focus:ring-sage placeholder:text-foreground/40 font-inter col-span-2" required />
                                </div>
                            </div>

                            <div className="bg-white p-8 rounded-3xl shadow-sm mb-10">
                                <h2 className="font-serif text-2xl text-foreground mb-2">Payment</h2>
                                <p className="text-sm text-foreground/60 mb-6 font-sans">All transactions are secure and encrypted.</p>

                                <div className="border border-sage bg-sage/5 rounded-xl p-6 relative overflow-hidden">
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="cod" name="payment" className="text-sage focus:ring-sage h-5 w-5" defaultChecked />
                                        <label htmlFor="cod" className="ml-3 font-semibold text-foreground tracking-widest uppercase text-sm">Cash on Delivery (COD)</label>
                                    </div>
                                    <p className="text-foreground/70 text-sm ml-8 font-sans">Pay with cash upon delivery.</p>
                                    <div className="absolute top-0 right-0 p-4">
                                        <span className="text-2xl">💵</span>
                                    </div>
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-clay hover:bg-clay/90 text-white py-5 rounded-full uppercase tracking-widest font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                                Place Order
                            </button>
                        </form>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:col-span-5">
                        <div className="bg-white p-8 rounded-3xl shadow-sm sticky top-28 border border-tan/20">
                            <h2 className="font-serif text-2xl text-foreground mb-6">Order Summary</h2>

                            <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
                                {cart.map(item => (
                                    <div key={`${item.id}-${item.size}`} className="flex justify-between items-center gap-4">
                                        <div className="relative">
                                            <div className="w-16 h-16 rounded-xl overflow-hidden bg-tan/20 border border-tan/50">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <span className="absolute -top-2 -right-2 bg-clay text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                                                {item.quantity}
                                            </span>
                                        </div>
                                        <div className="flex-grow">
                                            <h4 className="font-serif text-sm font-medium text-foreground">{item.name}</h4>
                                            <p className="text-xs text-foreground/60 uppercase">{item.size}</p>
                                        </div>
                                        <div className="font-sans font-semibold text-sm text-foreground">
                                            Rs. {item.price * item.quantity}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-tan/30 pt-6 space-y-4 font-sans text-sm text-foreground/80">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span className="font-medium text-foreground">Rs. {subtotal}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span className="font-medium text-foreground">Rs. {shipping}</span>
                                </div>
                            </div>

                            <div className="border-t border-tan/30 mt-6 pt-6 flex justify-between items-end">
                                <span className="font-serif text-xl text-foreground">Total</span>
                                <span className="font-sans text-3xl font-bold text-clay">Rs. {total}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
