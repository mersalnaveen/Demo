import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="border rounded-lg overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-lg">
        <div className="relative w-full h-64 bg-gray-200">
          <Image
            src={product.image}
            alt={product.name}
            fill={true}
            style={{objectFit: 'cover'}}
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
          <p className="mt-2 text-xl font-bold text-gray-900">${product.price.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  );
}
