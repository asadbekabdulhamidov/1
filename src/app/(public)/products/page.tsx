import Link from 'next/link';
import { getProducts } from '@/src/services/product.service';

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <h1>Products</h1>

      {products.map((p: any) => (
        <div key={p.id}>
          <Link href={`/products/${p.id}`}>{p.title}</Link>
        </div>
      ))}
    </div>
  );
}
