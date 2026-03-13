import { getProductById } from '@/src/services/product.service';

export default async function ProductPage({ params }: any) {
  const { id } = await params;
  const product = await getProductById(id);

  return (
    <div>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <p>${product.price}</p>
    </div>
  );
}
