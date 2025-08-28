"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

interface Product {
  _id: string;
  productName: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  imageUrl?: string;
}

export default function FeaturedProductsCard({ products }: { products: Product[] }) {
  const router = useRouter();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map(product => (
        <div key={product._id} className="bg-white dark:bg-gray-800 p-4 rounded shadow hover:shadow-lg transition flex flex-col">
          {product.imageUrl && (
            <div className="relative w-full h-48 mb-4">
              <Image src={product.imageUrl} alt={product.productName} fill className="object-cover rounded" sizes="(max-width: 768px) 100vw, 33vw" />
            </div>
          )}
          <h3 className="text-xl font-semibold mb-2">{product.productName}</h3>
          <p className="text-gray-500 mb-1">Category: {product.category}</p>
          <p className="text-gray-500 mb-1">Price: ${product.price}</p>
          <p className="text-gray-500 mb-1">Stock: {product.stock}</p>
          <p className="text-gray-600 mt-2 flex-1">{product.description}</p>
          <button onClick={() => router.push(`/products/${product._id}`)} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Details</button>
        </div>
      ))}
    </div>
  );
}
