import { getProducts } from "@/lib/products";
import ShopContent from "@/components/shop/ShopContent";

export const dynamic = "force-dynamic";

export const metadata = {
    title: "Shop All | Tooni Wear",
    description: "Browse our complete collection of sustainable children's clothing.",
};

export default async function ShopPage() {
    const products = await getProducts();

    return (
        <div className="bg-background min-h-screen py-16">
            <ShopContent products={products} />
        </div>
    );
}

