import fs from "fs/promises";
import path from "path";

export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    description: string;
    details: string[];
    image: string;
    gallery: string[];
}

const dbPath = path.join(process.cwd(), "data", "products.json");

// Read helper
export async function getProducts(): Promise<Product[]> {
    try {
        const data = await fs.readFile(dbPath, "utf-8");
        return JSON.parse(data) as Product[];
    } catch (error) {
        console.error("Error reading products database:", error);
        return [];
    }
}

// Read by ID helper
export async function getProductById(id: string): Promise<Product | null> {
    const products = await getProducts();
    const product = products.find((p) => p.id === id);
    return product || null;
}

// Write / Add helper
export async function addProduct(newProductData: Omit<Product, "id">): Promise<Product> {
    const products = await getProducts();
    
    // Generate a unique ID (numeric sequence or timestamp)
    const newId = products.length > 0 
        ? (Math.max(...products.map(p => parseInt(p.id) || 0)) + 1).toString()
        : "1";

    const newProduct: Product = {
        ...newProductData,
        id: newId,
    };

    products.push(newProduct);
    
    // Ensure the data directory exists
    const dirPath = path.dirname(dbPath);
    await fs.mkdir(dirPath, { recursive: true });

    // Write back to products.json
    await fs.writeFile(dbPath, JSON.stringify(products, null, 2), "utf-8");

    return newProduct;
}
