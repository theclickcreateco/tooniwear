import { NextResponse } from "next/server";
import { getProductById } from "@/lib/products";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const resolvedParams = await params;
        const product = await getProductById(resolvedParams.id);

        if (!product) {
            return NextResponse.json(
                { error: "Product not found." },
                { status: 404 }
            );
        }

        return NextResponse.json(product);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to retrieve product details." },
            { status: 500 }
        );
    }
}
