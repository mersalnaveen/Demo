import { products } from '@/lib/placeholder-data';
import { Product } from '@/lib/types';
import { notFound } from 'next/navigation';
import ProductDetails from '@/components/ProductDetails';

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const product = products.find((p: Product) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <ProductDetails product={product} />
    </div>
  );
}
