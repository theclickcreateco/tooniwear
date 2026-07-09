import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | Tooni Wear",
    description: "Learn how Tooni Wear collects, uses, and protects your personal information when you visit or shop with us.",
};

export default function PrivacyPolicy() {
    return (
        <div className="bg-background min-h-screen py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-sm font-sans tracking-widest text-clay uppercase mb-3">Our Commitments</p>
                    <h1 id="privacy-policy-title" className="text-4xl md:text-5xl font-serif text-foreground">Privacy Policy</h1>
                    <div className="h-1 w-20 bg-sage mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-tan/30 space-y-10 text-foreground/80 font-sans leading-relaxed text-justify">
                    <section className="space-y-4">
                        <h2 id="sec-introduction" className="text-2xl font-serif text-foreground">1. Introduction</h2>
                        <p>
                            Welcome to Tooni Wear. We respect your privacy and are committed to protecting your personal data. 
                            This privacy policy will inform you about how we look after your personal data when you visit our website 
                            and tell you about your privacy rights and how the law protects you.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 id="sec-data-collection" className="text-2xl font-serif text-foreground">2. Information We Collect</h2>
                        <p>
                            We may collect, use, store, and transfer different kinds of personal data about you which we have grouped together as follows:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-foreground/75">
                            <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
                            <li><strong>Contact Data</strong> includes billing address, delivery address, email address, and telephone numbers.</li>
                            <li><strong>Transaction Data</strong> includes details about payments to and from you and other details of products you have purchased from us.</li>
                            <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 id="sec-data-usage" className="text-2xl font-serif text-foreground">3. How We Use Your Information</h2>
                        <p>
                            We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-foreground/75">
                            <li>To process and deliver your order, including managing payments, fees, and charges.</li>
                            <li>To manage our relationship with you, including notifying you about changes to our terms or privacy policy.</li>
                            <li>To deliver relevant website content and advertisements to you and measure the effectiveness of our advertising.</li>
                            <li>To use data analytics to improve our website, products/services, marketing, and customer experiences.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 id="sec-data-security" className="text-2xl font-serif text-foreground">4. Data Security</h2>
                        <p>
                            We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way, altered, or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors, and other third parties who have a business need to know.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 id="sec-cookies" className="text-2xl font-serif text-foreground">5. Cookies</h2>
                        <p>
                            You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function properly.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 id="sec-contact-us" className="text-2xl font-serif text-foreground">6. Contact Us</h2>
                        <p>
                            If you have any questions about this privacy policy or our privacy practices, please contact us at:
                        </p>
                        <p className="bg-background p-4 rounded-xl font-serif italic text-center text-foreground/90 border border-tan/30">
                            Email: support@tooniwear.com<br />
                            Address: Clothing Nexus Office, Lahore, Pakistan
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
