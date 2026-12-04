import Link from 'next/link';
import Image from 'next/image';
import { formatPrice, cn } from '@/lib/utils';
import FabricSwatch from '@/components/atelier/FabricSwatch';
import { Pin } from '@/components/atelier/Illustrations';
import type { Product } from '@/types';

type ProductCardProps = {
  product: Product;
  /** Affiche matières et dimensions sous le nom */
  detailed?: boolean;
};

const tilts = [
  '-rotate-[1.6deg]',
  'rotate-[1.2deg]',
  '-rotate-[0.6deg]',
  'rotate-[2deg]',
  'rotate-[0.4deg]',
];
const pinColors = ['#e59e78', '#7d9470', '#2c3f8f', '#d8c19c'];

function seed(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 33 + id.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** Étiquette kraft suspendue par un fil */
function HangTag({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone: 'kraft' | 'encre';
}) {
  return (
    <span className="absolute -right-2 top-6 z-10 flex items-center rotate-[8deg] origin-left">
      <span aria-hidden className="h-px w-5 bg-fil/50" />
      <span
        className={cn(
          'relative pl-4 pr-3 py-1 text-[13px] font-medium [clip-path:polygon(10px_0,100%_0,100%_100%,10px_100%,0_50%)]',
          tone === 'kraft' ? 'tex-kraft text-fil' : 'bg-encre text-papier'
        )}
      >
        <span
          aria-hidden
          className="absolute left-[9px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-papier"
        />
        {children}
      </span>
    </span>
  );
}

export default function ProductCard({
  product,
  detailed = false,
}: ProductCardProps) {
  const s = seed(product.id);
  const mainImage = product.images[0]?.url;
  const onSale = product.salePrice !== null;

  return (
    <article className="group">
      <Link
        href={`/boutique/${product.slug}`}
        className="block focus-visible:outline-offset-8"
      >
        <div className="relative pt-3">
          {/* Tirage photo posé sur la table */}
          <div
            className={cn(
              'relative bg-[#fbf7ee] p-2 sm:p-2.5 pb-2.5 sm:pb-3 shadow-[0_1px_2px_rgb(51_36_27/0.12),0_14px_28px_-14px_rgb(51_36_27/0.4)]',
              'transition-transform duration-300 ease-out group-hover:rotate-0 group-hover:-translate-y-1',
              tilts[s % tilts.length]
            )}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-cream">
              {mainImage ? (
                <Image
                  src={mainImage}
                  alt={product.images[0]?.alt || product.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <FabricSwatch seed={product.name} />
              )}
            </div>
          </div>

          <Pin
            className="absolute left-1/2 -top-1 z-10 w-4 sm:w-5 -translate-x-1/2 rotate-[14deg]"
            color={pinColors[s % pinColors.length]}
          />

          {onSale ? (
            <HangTag tone="encre">
              −{Math.round((1 - product.salePrice! / product.price) * 100)} %
            </HangTag>
          ) : product.isOnDemand ? (
            <HangTag tone="kraft">Sur commande</HangTag>
          ) : null}
        </div>

        <div className="mt-5 sm:mt-6 px-1">
          {product.category && (
            <p className="font-hand text-encre text-[22px] sm:text-[26px] leading-none mb-1">
              {product.category.name}
            </p>
          )}
          <h3 className="text-lg sm:text-[1.6rem] leading-tight text-fil group-hover:text-encre transition-colors line-clamp-2">
            {product.name}
          </h3>

          <div className="mt-2 flex items-baseline gap-3">
            <p
              className={cn(
                'text-[15px] sm:text-base font-semibold tabular-nums',
                onSale ? 'text-encre' : 'text-fil'
              )}
            >
              {formatPrice(onSale ? product.salePrice! : product.price)}
            </p>
            {onSale && (
              <p className="text-sm text-text-light line-through tabular-nums">
                {formatPrice(product.price)}
              </p>
            )}
          </div>

          {detailed && (product.materials || product.dimensions) && (
            <p className="mt-2 hidden sm:block text-sm text-text-muted leading-snug">
              {[product.materials, product.dimensions]
                .filter(Boolean)
                .join(', ')}
            </p>
          )}
        </div>
      </Link>
    </article>
  );
}
