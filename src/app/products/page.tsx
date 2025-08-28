"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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

const ProductPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://express-server-sooty.vercel.app/api/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleDetails = (id: string) => {
    router.push(`/products/${id}`);
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6">All Products</h1>
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white dark:bg-gray-800 p-4 rounded shadow hover:shadow-lg transition flex flex-col"
            >
              {product.imageUrl && (
                <div className="relative w-full h-48 mb-4">
                  <Image
                    src={product.imageUrl}
                    alt={product.productName}
                    fill
                    className="object-cover rounded"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
              )}
              <h2 className="text-xl font-semibold mb-2">{product.productName}</h2>
              <p className="text-gray-500 mb-1">Category: {product.category}</p>
              <p className="text-gray-500 mb-1">Price: ${product.price}</p>
              <p className="text-gray-500 mb-1">Stock: {product.stock}</p>
              <p className="text-gray-600 mt-2 flex-1">{product.description}</p>

              <button
                onClick={() => handleDetails(product._id)}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductPage;
