import Link from 'next/link';
import ProductForm from '@/components/admin/ProductForm';
import { categories } from '@/content/catalogue';

export const metadata = { title: 'Nouveau produit' };

export default function NouveauProduitPage() {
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
          Nouveau produit
        </h1>
      </div>
      <ProductForm categories={categories} />
    </div>
  );
}
