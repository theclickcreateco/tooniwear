import { NextResponse } from "next/server";
import { getProducts, addProduct } from "@/lib/products";

export async function GET() {
    try {
        const products = await getProducts();
        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to retrieve products." },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, price, category, description, details, image, gallery } = body;

        // Basic validation
        if (!name || typeof name !== "string") {
            return NextResponse.json({ error: "Product name is required." }, { status: 400 });
        }
        if (!price || typeof price !== "number" || price <= 0) {
            return NextResponse.json({ error: "Valid price is required." }, { status: 400 });
        }
        if (!category || typeof category !== "string") {
            return NextResponse.json({ error: "Category is required." }, { status: 400 });
        }
        if (!description || typeof description !== "string") {
            return NextResponse.json({ error: "Description is required." }, { status: 400 });
        }
        if (!image || typeof image !== "string") {
            return NextResponse.json({ error: "Main image URL is required." }, { status: 400 });
        }

        const newProduct = await addProduct({
            name,
            price,
            category,
            description,
            details: Array.isArray(details) ? details : [],
            image,
            gallery: Array.isArray(gallery) && gallery.length > 0 ? gallery : [image],
        });

        return NextResponse.json(newProduct, { status: 201 });
    } catch (error) {
        console.error("Error creating product:", error);
        return NextResponse.json(
            { error: "Failed to create product." },
            { status: 500 }
        );
    }
}
