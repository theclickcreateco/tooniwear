"use client";

import Link from "next/link";
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const { cart, removeItem, updateQuantity, subtotal } = useCart();

    const shipping = cart.length > 0 ? 500 : 0;
    const total = subtotal + shipping;

    if (cart.length === 0) {
        return (
            <div className="bg-[#F7F3ED] min-h-[80vh] flex items-center justify-center">
                <div className="text-center">
                    <ShoppingBag className="w-20 h-20 text-tan/40 mx-auto mb-6" />
                    <h1 className="text-4xl font-serif text-foreground mb-4">Your cart is empty</h1>
                    <p className="text-foreground/60 mb-10 font-sans">Looks like you haven't added anything yet.</p>
                    <Link href="/shop" className="bg-clay text-white px-10 py-4 rounded-full uppercase tracking-widest font-bold text-sm shadow-lg hover:bg-clay/90 transition-all">
                        Start Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-[#F7F3ED] min-h-screen py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-10 text-center">Your Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cart.map((item) => (
                            <div key={`${item.id}-${item.size}`} className="bg-white p-6 rounded-3xl shadow-sm flex flex-col sm:flex-row gap-6 items-center">
                                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-2xl" />

                                <div className="flex-grow flex flex-col justify-between h-full space-y-4 sm:space-y-0 w-full">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-serif text-lg text-foreground font-medium">{item.name}</h3>
                                            <p className="text-sm text-foreground/60 uppercase tracking-widest mt-1">Size: {item.size}</p>
                                        </div>
                                        <p className="font-sans font-semibold text-clay">Rs. {item.price}</p>
                                    </div>

                                    <div className="flex justify-between items-center">
                                        {/* Quantity Selector */}
                                        <div className="flex items-center border border-tan/50 rounded-full px-3 py-1 bg-background/50">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                                                className="text-foreground hover:text-clay p-1 transition-colors"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="mx-4 font-sans font-medium w-4 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                                                className="text-foreground hover:text-clay p-1 transition-colors"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => removeItem(item.id, item.size)}
                                            className="text-foreground/40 hover:text-red-500 transition-colors p-2"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <Link href="/shop" className="inline-flex items-center text-sm uppercase tracking-widest text-clay hover:text-clay/80 font-medium transition-colors mt-8">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Continue Shopping
                        </Link>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-8 rounded-3xl shadow-sm sticky top-28">
                            <h2 className="font-serif text-2xl text-foreground mb-6">Order Summary</h2>

                            <div className="space-y-4 mb-6 pb-6 border-b border-tan/30 text-foreground/80 font-sans">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>Rs. {subtotal}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span>Rs. {shipping}</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-end mb-8">
                                <span className="font-serif text-xl text-foreground">Total</span>
                                <span className="font-sans text-2xl font-semibold text-clay">Rs. {total}</span>
                            </div>

                            <Link href="/checkout" className="block w-full text-center bg-clay hover:bg-clay/90 text-white py-4 rounded-full uppercase tracking-widest font-semibold text-sm shadow-md transition-transform hover:scale-[1.02]">
                                Proceed to Checkout
                            </Link>

                            <div className="mt-6 flex items-center justify-center space-x-2 text-xs text-foreground/50 tracking-widest uppercase">
                                <span>🔒 Secure Checkout</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
