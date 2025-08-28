"use client";

import FeaturedProductsCard from "@/components/shared/FeaturedProductsCard";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";


interface Product {
  _id: string;
  productName: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  imageUrl?: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("https://express-server-sooty.vercel.app/api/products")
      .then(res => res.json())
      .then(data => {
        const sorted = data.sort((a: Product, b: Product) => b.price - a.price);
        setProducts(sorted.slice(0, 6));
      });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <div className="w-full h-screen relative bg-gray-900 text-white mt-10">
        <div className="absolute inset-0 -z-10">
          <Image src="/images/hero-bg.jpg" alt="Hero Background" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="flex flex-col items-center justify-center h-full text-center px-6 md:px-12">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">Discover the Best Mobile Devices</h1>
          <p className="text-lg md:text-2xl mb-8">Shop the latest smartphones and accessories with amazing deals.</p>
          <Link href="/products">
            <span className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-semibold transition-colors">
              Shop Now
            </span>
          </Link>
        </div>
      </div>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Featured Products</h2>
        <FeaturedProductsCard products={products} />
        <div className="text-center mt-6">
          <Link href="/products" className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            See All Products
          </Link>
        </div>
      </section>
    </div>
  );
}
