import Link from 'next/link';
import ProductCard from '@/components/shop/ProductCard';
import { ThreadPoint } from '@/components/atelier/Thread';
import type { Product } from '@/types';

type FeaturedProductsProps = { products: Product[] };

// Décalages verticaux : les pièces sont posées sur la table, pas alignées en rayon
const offsets = ['lg:mt-0', 'lg:mt-24', 'lg:mt-10'];

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="relative py-20 sm:py-28">
      <ThreadPoint x={0.025} className="absolute top-8" />

      <div className="max-w-[76rem] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] text-fil">
              Sur la table en ce moment
            </h2>
            <p className="mt-4 max-w-[36rem] text-text-muted text-lg leading-relaxed">
              Une sélection de pièces sorties de l’atelier. Chacune est cousue
              en petite quantité : quand elle est partie, une autre prend sa
              place.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Link href="/boutique" className="link-stitch font-medium text-fil">
              Voir toutes les créations
            </Link>
          </div>
        </div>

        {products.length === 0 ? (
          <p className="font-hand text-3xl text-encre py-10">
            Rien sur la table pour l’instant, les prochaines pièces arrivent.
          </p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-12 sm:gap-x-10 lg:gap-x-16">
            {products.map((product, i) => (
              <div key={product.id} className={offsets[i % offsets.length]}>
                <ProductCard product={product} detailed />
              </div>
            ))}
          </div>
        )}
      </div>

      <ThreadPoint x={0.025} className="absolute bottom-8" />
    </section>
  );
}
