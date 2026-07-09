import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms of Service | Tooni Wear",
    description: "Read the Terms of Service for using Tooni Wear's website, services, and online store.",
};

export default function TermsOfService() {
    return (
        <div className="bg-background min-h-screen py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-sm font-sans tracking-widest text-clay uppercase mb-3">Our Agreement</p>
                    <h1 id="terms-title" className="text-4xl md:text-5xl font-serif text-foreground">Terms of Service</h1>
                    <div className="h-1 w-20 bg-sage mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-tan/30 space-y-10 text-foreground/80 font-sans leading-relaxed text-justify">
                    <section className="space-y-4">
                        <h2 id="sec-terms-overview" className="text-2xl font-serif text-foreground">1. Overview</h2>
                        <p>
                            This website is operated by Tooni Wear. Throughout the site, the terms &ldquo;we&rdquo;, &ldquo;us&rdquo; and &ldquo;our&rdquo; refer to Tooni Wear. Tooni Wear offers this website, including all information, tools and services available from this site to you, the user, conditioned upon your acceptance of all terms, conditions, policies and notices stated here.
                        </p>
                        <p>
                            By visiting our site and/ or purchasing something from us, you engage in our &ldquo;Service&rdquo; and agree to be bound by the following terms and conditions (&ldquo;Terms of Service&rdquo;, &ldquo;Terms&rdquo;), including those additional terms and conditions and policies referenced herein and/or available by hyperlink.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 id="sec-store-terms" className="text-2xl font-serif text-foreground">2. Online Store Terms</h2>
                        <p>
                            By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence, or that you are the age of majority in your state or province of residence and you have given us your consent to allow any of your minor dependents to use this site.
                        </p>
                        <p>
                            You may not use our products for any illegal or unauthorized purpose nor may you, in the use of the Service, violate any laws in your jurisdiction (including but not limited to copyright laws).
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 id="sec-modifications" className="text-2xl font-serif text-foreground">3. Modifications to the Service and Prices</h2>
                        <p>
                            Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue the Service (or any part or content thereof) without notice at any time. We shall not be liable to you or to any third-party for any modification, price change, suspension or discontinuance of the Service.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 id="sec-products-services" className="text-2xl font-serif text-foreground">4. Products or Services</h2>
                        <p>
                            Certain products or services may be available exclusively online through the website. These products or services may have limited quantities and are subject to return or exchange only according to our Return Policy.
                        </p>
                        <p>
                            We have made every effort to display as accurately as possible the colors and images of our products that appear at the store. We cannot guarantee that your computer monitor&apos;s display of any color will be accurate.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 id="sec-billing-info" className="text-2xl font-serif text-foreground">5. Accuracy of Billing and Account Information</h2>
                        <p>
                            We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household or per order. In the event that we make a change to or cancel an order, we may attempt to notify you by contacting the email and/or billing address/phone number provided at the time the order was made.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 id="sec-governing-law" className="text-2xl font-serif text-foreground">6. Governing Law</h2>
                        <p>
                            These Terms of Service and any separate agreements whereby we provide you Services shall be governed by and construed in accordance with the laws of Pakistan.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
