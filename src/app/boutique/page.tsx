import ProductCard from '@/components/shop/ProductCard';
import ReferralBanner from '@/components/shop/ReferralBanner';
import Link from 'next/link';
import { categories, getProducts } from '@/content/catalogue';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Boutique - Créations artisanales',
  description:
    "Pièces uniques cousues à la main en France. Chaque création n'existe qu'en un seul exemplaire.",
};

type SearchParams = { categorie?: string };

export default async function BoutiquePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const products = getProducts(params.categorie);

  const activeCategory = categories.find((c) => c.slug === params.categorie);
  const filters = [{ slug: undefined, name: 'Tout voir' }, ...categories];

  return (
    <div className="min-h-screen">
      {/* En-tête : feuille de patron */}
      <header className="tex-patron border-b border-encre/15">
        <div className="max-w-[76rem] mx-auto px-4 sm:px-6 pt-14 pb-12 sm:pt-20 sm:pb-16 grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.025em] text-fil">
              {activeCategory ? activeCategory.name : 'La boutique'}
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-text-muted">
              Chaque création est cousue à la main, en petite quantité ou à la
              commande. Prenez votre temps, et si une pièce n’est plus là,
              demandez-la sur mesure.
            </p>
          </div>
          {products.length > 0 && (
            <p className="lg:col-span-4 lg:text-right font-hand text-encre text-[34px] leading-none -rotate-2">
              {products.length} pièce{products.length > 1 ? 's' : ''} sur la
              table
            </p>
          )}
        </div>

        {/* Filtres : étiquettes de tissu */}
        {categories.length > 0 && (
          <nav
            aria-label="Catégories"
            className="max-w-[76rem] mx-auto px-4 sm:px-6 pb-8 flex gap-3 overflow-x-auto scrollbar-none"
          >
            {filters.map((cat) => {
              const active = cat.slug === params.categorie;
              return (
                <Link
                  key={cat.name}
                  href={
                    cat.slug ? `/boutique?categorie=${cat.slug}` : '/boutique'
                  }
                  aria-current={active ? 'page' : undefined}
                  className={`stitched shrink-0 px-5 py-2.5 text-[15px] transition-colors ${
                    active
                      ? 'bg-encre text-papier'
                      : 'bg-[#fbf7ee] text-fil hover:bg-cream'
                  }`}
                  style={
                    {
                      '--stitch-inset': '3px',
                      ...(active
                        ? { '--stitch': 'rgb(245 239 227 / .5)' }
                        : {}),
                    } as React.CSSProperties
                  }
                >
                  {cat.name}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      <div className="max-w-[76rem] mx-auto px-4 sm:px-6 py-14 sm:py-20">
        {products.length === 0 ? (
          <div className="py-16 sm:py-24 max-w-xl">
            <p className="text-3xl sm:text-4xl text-fil">
              {params.categorie
                ? 'Rien dans cette catégorie pour l’instant.'
                : 'Les créations arrivent bientôt.'}
            </p>
            <p className="mt-4 text-text-muted text-lg">
              Une idée précise en tête ? L’atelier peut la coudre pour vous.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 items-center">
              <Link href="/contact" className="btn-primary">
                Demander une pièce sur mesure
              </Link>
              {params.categorie && (
                <Link
                  href="/boutique"
                  className="link-stitch text-fil font-medium"
                >
                  Voir toutes les créations
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-14 sm:gap-x-10 lg:gap-x-14 lg:gap-y-20 lg:[&>*:nth-child(3n+2)]:mt-14">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} detailed />
            ))}
          </div>
        )}

        <ReferralBanner />
      </div>
    </div>
  );
}
