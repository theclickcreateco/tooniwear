import { Metadata } from "next";
import { RefreshCw, ShieldAlert, CheckCircle, Package } from "lucide-react";

export const metadata: Metadata = {
    title: "Return & Exchange Policy | Tooni Wear",
    description: "Learn about Tooni Wear's return and exchange policies, including our 7-day exchange window and damaged delivery policy.",
};

export default function ReturnPolicy() {
    return (
        <div className="bg-background min-h-screen py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-sm font-sans tracking-widest text-clay uppercase mb-3">Our Policies</p>
                    <h1 id="return-policy-title" className="text-4xl md:text-5xl font-serif text-foreground">Return &amp; Exchange Policy</h1>
                    <div className="h-1 w-20 bg-sage mx-auto mt-6 rounded-full"></div>
                </div>

                {/* Policy Highlights Card */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    <div className="bg-white p-8 rounded-3xl border border-tan/30 shadow-sm flex flex-col items-center text-center">
                        <div className="w-16 h-16 rounded-full bg-sage/10 flex items-center justify-center mb-6">
                            <RefreshCw className="w-8 h-8 text-sage" />
                        </div>
                        <h2 className="font-serif text-xl text-foreground mb-3 font-bold">7-Day Exchange Policy</h2>
                        <p className="text-sm text-foreground/70 font-sans leading-relaxed">
                            Need a different size or pattern? You can request an exchange for any items in your order within 7 days of delivery.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-tan/30 shadow-sm flex flex-col items-center text-center">
                        <div className="w-16 h-16 rounded-full bg-clay/10 flex items-center justify-center mb-6">
                            <ShieldAlert className="w-8 h-8 text-clay" />
                        </div>
                        <h2 className="font-serif text-xl text-foreground mb-3 font-bold">No Returns / Refunds</h2>
                        <p className="text-sm text-foreground/70 font-sans leading-relaxed">
                            We do not accept returns or offer refunds unless a product was unfortunately delivered in a damaged condition.
                        </p>
                    </div>
                </div>

                {/* Policy Details */}
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-tan/30 space-y-10 text-foreground/80 font-sans leading-relaxed text-justify">
                    <section className="space-y-4">
                        <h2 id="sec-exchanges" className="text-2xl font-serif text-foreground">1. Exchange Guidelines (Within 7 Days)</h2>
                        <p>
                            We want you and your little explorers to be completely comfortable in Tooni Wear. If you need to exchange an item, please keep in mind:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-foreground/75">
                            <li>The exchange request must be initiated within <strong>7 calendar days</strong> of receiving your delivery.</li>
                            <li>Items must be unworn, unwashed, and in their original packaging with all product tags still attached.</li>
                            <li>Exchanges are subject to stock availability. If your desired size or design is out of stock, we can issue store credit.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 id="sec-damaged-products" className="text-2xl font-serif text-foreground">2. Damaged or Defective Items</h2>
                        <p>
                            Every Tooni Wear garment is carefully inspected before leaving our hands. However, if you receive a product that is damaged or defective upon arrival, we will make it right:
                        </p>
                        <p>
                            Please notify us at <span className="font-semibold text-clay">support@tooniwear.com</span> within <strong>48 hours</strong> of delivery with clear photographs showing the damage. Once verified, we will arrange for a replacement or process a full refund.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 id="sec-process" className="text-2xl font-serif text-foreground">3. How to Request an Exchange</h2>
                        <p>
                            To initiate an exchange, please follow these steps:
                        </p>
                        <ol className="list-decimal pl-6 space-y-3 text-foreground/75">
                            <li>Email <span className="font-semibold text-clay">support@tooniwear.com</span> with your Order Number and details of the item(s) you wish to exchange.</li>
                            <li>State the size or item you would like as a replacement.</li>
                            <li>Our team will provide return mailing details. Please note that return shipping costs for size exchanges are the responsibility of the customer.</li>
                            <li>Once we receive and inspect the original item, your replacement will be dispatched.</li>
                        </ol>
                    </section>

                    {/* Important Note */}
                    <div className="bg-background p-6 rounded-2xl border border-tan/30 flex items-start space-x-4">
                        <Package className="w-6 h-6 text-sage shrink-0 mt-0.5" />
                        <div>
                            <h4 className="font-serif font-bold text-foreground mb-1">A Note on Small Batches</h4>
                            <p className="text-xs text-foreground/70 leading-relaxed">
                                Because we produce our designs in small, conscious batches to minimize waste, we cannot always guarantee that the exact same item will be available for exchanges. In these instances, we will gladly offer store credit or an exchange for an item of equal value.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
