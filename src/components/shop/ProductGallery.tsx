'use client';

import { useState } from 'react';
import Image from 'next/image';
import { m } from 'framer-motion';
import FabricSwatch from '@/components/atelier/FabricSwatch';
import { Pin } from '@/components/atelier/Illustrations';
import { cn } from '@/lib/utils';
import type { ProductImage } from '@/types';

type ProductGalleryProps = {
  images: ProductImage[];
  productName: string;
};

export default function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);
  const sorted = [...images].sort((a, b) => a.position - b.position);
  const mainImage = sorted[selected];

  return (
    <div className="flex flex-col gap-6">
      {/* Tirage principal, épinglé sur la table */}
      <div className="relative pt-3">
        <div className="relative bg-[#fbf7ee] p-2.5 sm:p-3.5 -rotate-[0.8deg] shadow-[0_2px_3px_rgb(51_36_27/0.1),0_30px_50px_-28px_rgb(51_36_27/0.55)]">
          <m.div
            key={selected}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="relative aspect-[4/5] sm:aspect-square overflow-hidden bg-cream"
          >
            {mainImage ? (
              <Image
                src={mainImage.url}
                alt={mainImage.alt || productName}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
                priority
              />
            ) : (
              <>
                <FabricSwatch seed={productName} />
                <p className="absolute bottom-4 left-4 right-4 font-hand text-fil text-2xl">
                  Photo de la pièce bientôt disponible
                </p>
              </>
            )}
          </m.div>
        </div>
        <Pin className="absolute left-10 -top-1 z-10 w-6 -rotate-12" />
        <Pin
          className="absolute right-12 -top-1 z-10 w-6 rotate-[18deg]"
          color="#7d9470"
        />
      </div>

      {/* Vignettes */}
      {sorted.length > 1 && (
        <div className="flex gap-3 overflow-x-auto scrollbar-none px-1 py-2">
          {sorted.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setSelected(i)}
              aria-label={`Afficher la vue ${i + 1}`}
              aria-pressed={selected === i}
              className={cn(
                'relative shrink-0 bg-[#fbf7ee] p-1.5 transition-transform',
                selected === i
                  ? 'outline-[1.5px] outline-dashed outline-encre outline-offset-2'
                  : 'opacity-75 hover:opacity-100 hover:-translate-y-0.5'
              )}
            >
              <Image
                src={img.url}
                alt=""
                width={80}
                height={80}
                className="h-16 w-16 sm:h-20 sm:w-20 object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
