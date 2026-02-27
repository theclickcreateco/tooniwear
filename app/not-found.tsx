import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-background px-4">
            <div className="text-center max-w-lg">
                <div className="text-9xl font-serif text-sage/20 mb-[-4rem]">404</div>
                <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Lost in the Fields</h1>
                <p className="text-foreground/70 text-lg mb-10 font-sans">
                    It seems this path doesn't lead anywhere. Let's get you back home to safety.
                </p>
                <Link
                    href="/"
                    className="inline-block bg-clay text-white px-10 py-4 rounded-full uppercase tracking-widest font-bold text-sm shadow-lg hover:bg-clay/90 transition-all hover:scale-105"
                >
                    Back to Tooni Wear
                </Link>
            </div>
        </div>
    );
}
