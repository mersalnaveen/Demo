"use client";

import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';

export default function ProductDetails({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="relative w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill={true}
          style={{objectFit: 'cover'}}
        />
      </div>
      <div>
        <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
        <p className="text-2xl font-semibold text-gray-800 mb-6">${product.price.toFixed(2)}</p>
        <p className="text-gray-600 mb-6">
          This is a detailed description of the {product.name}. It's a high-quality product that you're sure to love.
        </p>
        <button
          onClick={() => addToCart(product)}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
