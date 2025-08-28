"use client";

import React, { useState } from "react";

const AddProduct: React.FC = () => {
    const [productName, setProductName] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState<number | "">("");
    const [stock, setStock] = useState<number | "">("");
    const [description, setDescription] = useState("");
    const [imageUrl, setImageUrl] = useState(""); // new field

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!productName || !category || !price || !stock || !description || !imageUrl) {
            alert("Please fill all fields");
            return;
        }
         const fixedImageUrl = imageUrl
        .replace("i.ibb.co.com", "i.ibb.co")
        .replace("i.ibb.com", "i.ibb.co");


        const productData = {
            productName,
            category,
            price: Number(price),
            stock: Number(stock),
            description,
            imageUrl: fixedImageUrl, // send imageUrl to backend
        };

        try {
            const res = await fetch("https://express-server-sooty.vercel.app/api/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(productData),
            });

            if (res.ok) {
                alert("Product added successfully!");
                setProductName("");
                setCategory("");
                setPrice("");
                setStock("");
                setDescription("");
                setImageUrl(""); // reset imageUrl
            } else {
                alert("Failed to add product");
            }
        } catch (err) {
            console.error(err);
            alert("Error adding product");
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-800 rounded shadow mt-6">
            <h1 className="text-2xl font-bold mb-6">Add New Product</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-1 font-medium">Product Name</label>
                    <input
                        type="text"
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                        className="w-full border rounded p-2"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1 font-medium">Category</label>
                    <input
                        type="text"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full border rounded p-2"
                        required
                    />
                </div>

                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="block mb-1 font-medium">Price ($)</label>
                        <input
                            type="number"
                            value={price}
                            onChange={(e) => setPrice(Number(e.target.value))}
                            className="w-full border rounded p-2"
                            required
                        />
                    </div>
                    <div className="flex-1">
                        <label className="block mb-1 font-medium">Stock</label>
                        <input
                            type="number"
                            value={stock}
                            onChange={(e) => setStock(Number(e.target.value))}
                            className="w-full border rounded p-2"
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="block mb-1 font-medium">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full border rounded p-2"
                        rows={4}
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1 font-medium">Image URL</label>
                    <input
                        type="text"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        className="w-full border rounded p-2"
                        placeholder="https://example.co/image.jpg"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Add Product
                </button>
            </form>
        </div>
    );
};

export default AddProduct;
