"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

interface Product {
    _id: string;
    productName: string;
    category: string;
    price: number;
    stock: number;
    description: string;
    imageUrl?: string;
}

const ProductDetailsPage: React.FC = () => {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`https://express-server-sooty.vercel.app/api/products/${id}`);
                const data = await res.json();
                setProduct(data);
            } catch (err) {
                console.error("Error fetching product:", err);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchProduct();
    }, [id]);

    if (loading)
        return <div className="text-center mt-10 text-gray-500">Loading...</div>;
    if (!product)
        return (
            <div className="text-center mt-10 text-red-500">Product not found.</div>
        );

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">
            <div className="flex flex-col md:flex-row bg-white dark:bg-gray-900 shadow-lg rounded-lg overflow-hidden">
                {/* Product Image */}
                <div className="md:w-1/2 flex justify-center items-center bg-gray-100 dark:bg-gray-800 p-4">
                    {product.imageUrl ? (
                        <div className="relative w-full h-96">
                            <Image
                                src={product.imageUrl || '/placeholder.png'} // fallback image
                                alt={product.productName}
                                width={600}
                                height={400}
                                className="w-full h-80 object-cover md:rounded-2xl"
                                unoptimized
                            />
                        </div>
                    ) : (
                        <div className="text-gray-400">No image available</div>
                    )}
                </div>

                {/* Product Details */}
                <div className="md:w-1/2 p-6 flex flex-col justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
                            {product.productName}
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 mb-2">
                            Category: <span className="font-medium">{product.category}</span>
                        </p>
                        <p className="text-gray-500 dark:text-gray-400 mb-2">
                            Price: <span className="font-medium text-blue-600">${product.price}</span>
                        </p>
                        <p className="text-gray-500 dark:text-gray-400 mb-4">
                            Stock:{" "}
                            <span
                                className={`font-medium ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}
                            >
                                {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
                            </span>
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 mt-4">
                            {product.description}
                        </p>
                    </div>

                    <button
                        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={product.stock === 0}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsPage;
