import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductForm from '@/components/admin/ProductForm';
import { categories, getProduct, products } from '@/content/catalogue';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  return { title: product ? `Modifier ${product.name}` : 'Produit' };
}

export default async function ModifierProduitPage({ params }: Props) {
  const { id } = await params;
  // Le catalogue utilise le slug comme identifiant (src/content/catalogue.ts).
  const product = getProduct(id);
  if (!product) notFound();

  return (
    <div>
      <div className="mb-8">
        <Link
          href="/admin/produits"
          className="text-sm text-gray-400 transition-colors hover:text-gray-700"
        >
          ← Retour aux produits
        </Link>
        <h1 className="mt-2 text-2xl font-semibold text-gray-900">
          Modifier : {product.name}
        </h1>
      </div>
      <ProductForm
        categories={categories}
        initialData={{
          id: product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          salePrice: product.salePrice,
          stock: product.stock,
          isOnDemand: product.isOnDemand,
          leadTime: product.leadTime,
          materials: product.materials,
          dimensions: product.dimensions,
          featured: product.featured,
          active: product.active,
          categoryId: product.categoryId,
          images: product.images.map((i) => ({
            id: i.id,
            url: i.url,
            alt: i.alt,
          })),
        }}
      />
    </div>
  );
}
