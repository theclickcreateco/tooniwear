import Link from "next/link";

export default function BlogPage() {
    const posts = [
        {
            title: "Caring for Organic Linen",
            excerpt: "Tips on keeping your Tooni Wear favorites fresh and soft for years.",
            date: "June 12, 2024",
            image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&q=80&w=1470"
        },
        {
            title: "Small Batch Production",
            excerpt: "Why we choose small scale over mass production for our children.",
            date: "May 28, 2024",
            image: "https://images.unsplash.com/photo-1544365851-d409ed9498cc?auto=format&fit=crop&q=80&w=2070"
        }
    ];

    return (
        <div className="bg-background min-h-screen py-24">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-16">
                    <p className="text-sm font-sans tracking-widest text-clay uppercase mb-4">Journal</p>
                    <h1 className="text-5xl font-serif text-foreground">The Tooni Journal</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {posts.map((post, idx) => (
                        <div key={idx} className="group cursor-pointer">
                            <div className="aspect-[16/10] rounded-3xl overflow-hidden mb-6 bg-tan/10 shadow-md">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <p className="text-xs font-sans tracking-widest text-clay uppercase mb-2">{post.date}</p>
                            <h2 className="text-2xl font-serif text-foreground mb-4 group-hover:text-clay transition-colors">{post.title}</h2>
                            <p className="text-foreground/70 font-sans line-clamp-2">{post.excerpt}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
