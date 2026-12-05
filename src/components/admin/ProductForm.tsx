'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { HiOutlineTrash, HiOutlinePhotograph } from 'react-icons/hi';
import { useDemoWrite } from '@/lib/stores/demoStore';
import type { Category } from '@/types';

type ProductFormProps = {
  categories: Category[];
  initialData?: {
    id: string;
    name: string;
    description: string;
    price: number;
    salePrice: number | null;
    stock: number;
    isOnDemand: boolean;
    leadTime: string | null;
    materials: string | null;
    dimensions: string | null;
    featured: boolean;
    active: boolean;
    categoryId: string | null;
    images: { id: string; url: string; alt: string | null }[];
  };
};

/**
 * Le formulaire produit du site complet. Tout y est modifiable à l'écran ;
 * seul l'enregistrement est coupé, faute de base de données.
 */
export default function ProductForm({
  categories,
  initialData,
}: ProductFormProps) {
  const router = useRouter();
  const refuse = useDemoWrite((s) => s.refuse);
  const isEdit = !!initialData;

  const [form, setForm] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    price: initialData?.price?.toString() || '',
    salePrice: initialData?.salePrice?.toString() || '',
    stock: initialData?.stock?.toString() || '0',
    isOnDemand: initialData?.isOnDemand || false,
    leadTime: initialData?.leadTime || '',
    materials: initialData?.materials || '',
    dimensions: initialData?.dimensions || '',
    featured: initialData?.featured || false,
    active: initialData?.active !== false,
    categoryId: initialData?.categoryId || '',
  });
  const [promoEnabled, setPromoEnabled] = useState(!!initialData?.salePrice);
  const images = initialData?.images ?? [];

  const update =
    (k: string) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const toggle = (k: string) => () =>
    setForm((f) => ({ ...f, [k]: !(f as Record<string, unknown>)[k] }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    refuse(
      isEdit ? `Enregistrer « ${form.name} »` : `Publier « ${form.name} »`
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Informations principales */}
        <div className="space-y-6 lg:col-span-2">
          <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="font-semibold text-gray-900">
              Informations du produit
            </h2>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Nom du produit <span className="text-red-400">*</span>
              </label>
              <input
                required
                value={form.name}
                onChange={update('name')}
                placeholder="Pochette brodée en lin"
                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-gray-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Description <span className="text-red-400">*</span>
              </label>
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={update('description')}
                placeholder="Décrivez votre création : matières, usage, histoire…"
                className="w-full resize-y rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-gray-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Prix (€) <span className="text-red-400">*</span>
                </label>
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={update('price')}
                  placeholder="25.00"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-gray-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Stock disponible
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={update('stock')}
                  disabled={form.isOnDemand}
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-gray-400 focus:outline-none disabled:bg-gray-50 disabled:text-gray-400"
                />
              </div>
            </div>

            {/* Promotion directe */}
            <div className="overflow-hidden rounded-xl border border-gray-200">
              <button
                type="button"
                onClick={() => {
                  setPromoEnabled((v) => !v);
                  if (promoEnabled) setForm((f) => ({ ...f, salePrice: '' }));
                }}
                className="flex w-full items-center justify-between bg-gray-50 px-4 py-3 text-left transition-colors hover:bg-gray-100"
              >
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    Prix promotionnel
                  </p>
                  <p className="mt-0.5 text-xs text-gray-400">
                    Affiche un prix barré sur la boutique
                  </p>
                </div>
                <span
                  className={`flex h-6 w-10 flex-shrink-0 items-center rounded-full transition-colors ${promoEnabled ? 'bg-amber-500' : 'bg-gray-200'}`}
                >
                  <span
                    className={`mx-1 block h-4 w-4 rounded-full bg-white shadow transition-transform ${promoEnabled ? 'translate-x-4' : 'translate-x-0'}`}
                  />
                </span>
              </button>

              {promoEnabled && (
                <div className="space-y-3 px-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-gray-600">
                        Prix promo (€) <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          min="0.01"
                          step="0.01"
                          max={form.price || undefined}
                          value={form.salePrice}
                          onChange={update('salePrice')}
                          placeholder="Ex : 18.00"
                          className="w-full rounded-lg border border-gray-200 px-4 py-2.5 pr-8 text-sm focus:border-amber-400 focus:outline-none"
                        />
                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                          €
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col justify-end pb-0.5">
                      {form.price &&
                      form.salePrice &&
                      parseFloat(form.salePrice) > 0 &&
                      parseFloat(form.salePrice) < parseFloat(form.price) ? (
                        <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-center">
                          <p className="text-xs font-semibold text-amber-700">
                            −
                            {Math.round(
                              (1 -
                                parseFloat(form.salePrice) /
                                  parseFloat(form.price)) *
                                100
                            )}
                            %
                          </p>
                          <p className="mt-0.5 text-[10px] text-amber-600">
                            au lieu de {parseFloat(form.price).toFixed(2)} €
                          </p>
                        </div>
                      ) : (
                        <p className="text-center text-xs text-gray-400">
                          Entrez un prix inférieur au prix normal
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Matières
                </label>
                <input
                  value={form.materials}
                  onChange={update('materials')}
                  placeholder="Lin, coton…"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-gray-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Dimensions
                </label>
                <input
                  value={form.dimensions}
                  onChange={update('dimensions')}
                  placeholder="20 × 15 cm"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-gray-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Délai de fabrication
                </label>
                <input
                  value={form.leadTime}
                  onChange={update('leadTime')}
                  placeholder="3 à 5 jours"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-gray-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="font-semibold text-gray-900">Photos du produit</h2>

            {images.length > 0 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img) => (
                  <div
                    key={img.id}
                    className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100"
                  >
                    <Image
                      src={img.url}
                      alt={img.alt || ''}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => refuse('Supprimer cette photo')}
                      className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100"
                      aria-label="Supprimer cette photo"
                    >
                      <HiOutlineTrash className="h-5 w-5 text-white" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Le vrai site téléverse les fichiers ; ici il n'y a rien pour
                les recevoir, on le dit plutôt que d'ouvrir un sélecteur. */}
            <button
              type="button"
              onClick={() => refuse('Ajouter des photos')}
              className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 p-8 transition-colors hover:bg-gray-50"
            >
              <HiOutlinePhotograph className="mb-2 h-8 w-8 text-gray-300" />
              <p className="text-sm text-gray-500">
                Cliquez pour ajouter des photos
              </p>
              <p className="mt-1 text-xs text-gray-300">
                JPG, PNG · Plusieurs fichiers autorisés
              </p>
            </button>
          </div>
        </div>

        {/* Panneau droit */}
        <div className="space-y-4">
          <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="font-semibold text-gray-900">Organisation</h2>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Catégorie
              </label>
              <select
                value={form.categoryId}
                onChange={update('categoryId')}
                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-gray-400 focus:outline-none"
              >
                <option value="">Sans catégorie</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {[
              {
                key: 'active',
                label: 'Visible sur le site',
                desc: 'Les clients peuvent voir ce produit',
              },
              {
                key: 'featured',
                label: 'Mis en avant',
                desc: 'Affiché sur la page d’accueil',
              },
              {
                key: 'isOnDemand',
                label: 'Sur commande uniquement',
                desc: 'Pas de stock, fabriqué à la demande',
              },
            ].map(({ key, label, desc }) => (
              <div
                key={key}
                className="flex items-start justify-between gap-3 border-t border-gray-100 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-gray-800">{label}</p>
                  <p className="mt-0.5 text-xs text-gray-400">{desc}</p>
                </div>
                <button
                  type="button"
                  onClick={toggle(key)}
                  aria-label={label}
                  className={`h-6 w-10 flex-shrink-0 rounded-full transition-colors ${
                    (form as Record<string, unknown>)[key]
                      ? 'bg-green-500'
                      : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`mx-1 block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                      (form as Record<string, unknown>)[key]
                        ? 'translate-x-4'
                        : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-charcoal py-3 text-sm font-medium text-white transition-colors hover:bg-brown"
          >
            {isEdit
              ? '✓ Enregistrer les modifications'
              : '+ Publier le produit'}
          </button>

          <button
            type="button"
            onClick={() => router.back()}
            className="w-full rounded-lg border border-gray-200 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
          >
            Annuler
          </button>
        </div>
      </div>
    </form>
  );
}
