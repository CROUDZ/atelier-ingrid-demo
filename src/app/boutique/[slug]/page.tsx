import { notFound } from 'next/navigation';
import ProductGallery from '@/components/shop/ProductGallery';
import AddToCartButton from '@/components/shop/AddToCartButton';
import StarRating from '@/components/ui/StarRating';
import { formatPrice } from '@/lib/utils';
import WovenLabel from '@/components/atelier/WovenLabel';
import { FrenchFlag } from '@/components/atelier/Illustrations';
import Link from 'next/link';
import { getProduct, getProductReviews, products } from '@/content/catalogue';
import type { Metadata } from 'next';

type Props = { params: Promise<{ slug: string }> };

// Le catalogue est fixe : toutes les fiches sont rendues à la construction.
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const reviews = getProductReviews(product.id);
  const avgRating =
    reviews.length > 0
      ? Math.round(reviews.reduce((s, r) => s + r.rating, 0) / reviews.length)
      : 0;

  const isAvailable = product.isOnDemand || product.stock > 0;

  const specs = [
    { label: 'Matières', value: product.materials },
    { label: 'Dimensions', value: product.dimensions },
    { label: 'Délai', value: product.leadTime },
  ].filter((r) => r.value);

  return (
    <div className="min-h-screen">
      <div className="max-w-[76rem] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Fil d'Ariane */}
        <nav
          aria-label="Fil d’Ariane"
          className="flex flex-wrap items-center gap-2 text-sm text-text-light mb-10 sm:mb-14"
        >
          <Link href="/boutique" className="hover:text-encre transition-colors">
            Boutique
          </Link>
          {product.category && (
            <>
              <span aria-hidden>/</span>
              <Link
                href={`/boutique?categorie=${product.category.slug}`}
                className="hover:text-encre transition-colors"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <span aria-hidden>/</span>
          <span className="text-fil">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Galerie */}
          <div className="lg:col-span-7">
            <ProductGallery
              images={product.images}
              productName={product.name}
            />
          </div>

          {/* Infos produit */}
          <div className="lg:col-span-5 flex flex-col gap-7">
            <div>
              {product.category && (
                <p className="font-hand text-encre text-[28px] leading-none mb-2">
                  {product.category.name}
                </p>
              )}
              <h1 className="text-[clamp(2.4rem,4.5vw,3.6rem)] leading-[1.02] tracking-[-0.02em] text-fil">
                {product.name}
              </h1>
              {reviews.length > 0 && (
                <a
                  href="#avis"
                  className="mt-4 inline-flex items-center gap-2 text-text-muted hover:text-encre"
                >
                  <StarRating rating={avgRating} size="sm" />
                  <span className="text-sm">{reviews.length} avis</span>
                </a>
              )}
            </div>

            {/* Prix et disponibilité */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {product.salePrice !== null ? (
                <>
                  <p className="text-3xl text-encre font-display tabular-nums">
                    {formatPrice(product.salePrice)}
                  </p>
                  <p className="text-xl text-text-light line-through tabular-nums">
                    {formatPrice(product.price)}
                  </p>
                </>
              ) : (
                <p className="text-3xl text-fil font-display tabular-nums">
                  {formatPrice(product.price)}
                </p>
              )}
              <span
                className={`inline-flex items-center gap-2 px-3 py-1 text-sm border-[1.5px] border-dashed ${
                  isAvailable
                    ? 'border-sauge text-[#4f6444]'
                    : 'border-terracotta text-terracotta'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${isAvailable ? 'bg-sauge' : 'bg-terracotta'}`}
                />
                {product.isOnDemand
                  ? 'Cousue à la commande'
                  : product.stock > 0
                    ? product.stock === 1
                      ? 'Dernière pièce disponible'
                      : `${product.stock} pièces disponibles`
                    : 'Plus disponible'}
              </span>
            </div>

            <p className="text-lg leading-relaxed text-text-muted">
              {product.description}
            </p>

            {/* Fiche technique, façon patron */}
            {specs.length > 0 && (
              <dl
                className="stitched tex-patron px-6 py-5 space-y-3"
                style={
                  {
                    '--stitch': 'rgb(44 63 143 / .4)',
                    '--stitch-inset': '5px',
                  } as React.CSSProperties
                }
              >
                {specs.map((r) => (
                  <div
                    key={r.label}
                    className="grid grid-cols-[6.5rem_1fr] gap-3 items-baseline"
                  >
                    <dt className="text-sm text-text-muted">{r.label}</dt>
                    <dd className="font-hand text-encre text-[26px] leading-[1.05]">
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Bouton achat */}
            {isAvailable ? (
              <AddToCartButton
                product={{
                  productId: product.id,
                  name: product.name,
                  price: product.salePrice ?? product.price,
                  slug: product.slug,
                  imageUrl: product.images[0]?.url || '',
                  quantity: 1,
                }}
              />
            ) : (
              <div className="flex flex-wrap items-center gap-5">
                <Link href="/contact" className="btn-primary">
                  La demander sur mesure
                </Link>
                <Link
                  href="/boutique"
                  className="link-stitch text-fil font-medium"
                >
                  Voir les autres créations
                </Link>
              </div>
            )}

            {/* Garanties */}
            <div className="flex flex-wrap gap-3 pt-2">
              <WovenLabel>
                Fait main en France
                <FrenchFlag className="w-4 h-3 rounded-[1px]" />
              </WovenLabel>
              <WovenLabel>Livraison soignée partout en France</WovenLabel>
              <WovenLabel>Réponse sous 48 h</WovenLabel>
            </div>
          </div>
        </div>

        {/* Avis clients */}
        {reviews.length > 0 && (
          <section id="avis" className="mt-24 pt-14 relative scroll-mt-24">
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 stitch-line text-fil/25"
            />
            <h2 className="text-[clamp(2rem,4vw,3rem)] text-fil mb-10">
              Ce qu’en disent les clientes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {reviews.map((review, i) => (
                <figure
                  key={review.id}
                  className={`stitched bg-[#fbf7ee] p-7 shadow-[0_12px_26px_-18px_rgb(51_36_27/0.5)] ${
                    i % 2 ? 'rotate-[0.6deg]' : '-rotate-[0.6deg]'
                  }`}
                  style={
                    { '--stitch': 'rgb(44 63 143 / .3)' } as React.CSSProperties
                  }
                >
                  <StarRating rating={review.rating} size="sm" />
                  <blockquote className="mt-3 text-fil leading-relaxed">
                    « {review.comment} »
                  </blockquote>
                  <figcaption className="mt-3 font-hand text-encre text-2xl">
                    {review.user?.name || 'Une cliente'}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
