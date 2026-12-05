import Link from 'next/link';
import Image from 'next/image';
import { HiOutlinePhotograph } from 'react-icons/hi';
import { formatPrice } from '@/lib/utils';
import { products } from '@/content/catalogue';
import DeleteProductButton from '@/components/admin/DeleteProductButton';

export const metadata = { title: 'Produits' };

export default function AdminProduitsPage() {
  return (
    <div>
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Mes produits</h1>
          <p className="mt-1 text-gray-500">
            {products.length} produit{products.length > 1 ? 's' : ''} au total
          </p>
        </div>
        <Link
          href="/admin/produits/nouveau"
          className="flex flex-shrink-0 items-center gap-2 rounded-lg bg-charcoal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brown"
        >
          + Ajouter un produit
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Produit
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 sm:table-cell">
                  Catégorie
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Prix
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 md:table-cell">
                  Stock
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                  État
                </th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="transition-colors hover:bg-gray-50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                        {product.images[0] ? (
                          <Image
                            src={product.images[0].url}
                            alt={product.name}
                            width={48}
                            height={48}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <HiOutlinePhotograph className="h-5 w-5 text-gray-300" />
                          </div>
                        )}
                      </div>
                      <p className="text-sm font-medium text-gray-900">
                        {product.name}
                      </p>
                    </div>
                  </td>
                  <td className="hidden px-4 py-4 sm:table-cell">
                    <span className="text-sm text-gray-500">
                      {product.category?.name || '-'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    {product.salePrice !== null ? (
                      <div>
                        <span className="text-sm font-semibold text-terracotta">
                          {formatPrice(product.salePrice)}
                        </span>
                        <span className="ml-1.5 text-xs text-gray-400 line-through">
                          {formatPrice(product.price)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm font-medium text-gray-900">
                        {formatPrice(product.price)}
                      </span>
                    )}
                  </td>
                  <td className="hidden px-4 py-4 md:table-cell">
                    <span className="text-sm text-gray-500">
                      {product.isOnDemand
                        ? 'Sur commande'
                        : `${product.stock} en stock`}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${product.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}
                    >
                      {product.active ? 'Visible' : 'Masqué'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/produits/${product.id}`}
                        className="text-sm font-medium text-blue-600 hover:underline"
                      >
                        Modifier
                      </Link>
                      <DeleteProductButton productName={product.name} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
