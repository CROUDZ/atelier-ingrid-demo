'use client';

import { useState } from 'react';
import { m } from 'framer-motion';
import { HiOutlineShoppingBag, HiCheck } from 'react-icons/hi';
import { useCartStore } from '@/lib/stores/cartStore';
import type { CartItem } from '@/types';

type AddToCartButtonProps = {
  product: CartItem;
};

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  const handleAdd = () => {
    addItem({ ...product, quantity: qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Quantité */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-text-muted">Quantité</span>
        <div className="flex items-center border-[1.5px] border-fil/30 bg-[#fbf7ee]">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="w-10 h-10 flex items-center justify-center text-text-muted hover:text-encre transition-colors text-lg"
            aria-label="Diminuer"
          >
            –
          </button>
          <span
            className="w-12 text-center text-sm font-medium tabular-nums"
            aria-live="polite"
          >
            {qty}
          </span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="w-10 h-10 flex items-center justify-center text-text-muted hover:text-encre transition-colors text-lg"
            aria-label="Augmenter"
          >
            +
          </button>
        </div>
      </div>

      {/* Bouton ajouter */}
      <m.button
        whileTap={{ scale: 0.98 }}
        onClick={handleAdd}
        className={`btn-primary w-full py-4 text-base ${added ? '!bg-sauge !shadow-none' : ''}`}
      >
        {added ? (
          <>
            <HiCheck className="w-5 h-5" />
            Ajouté au panier
          </>
        ) : (
          <>
            <HiOutlineShoppingBag className="w-5 h-5" />
            Ajouter au panier
          </>
        )}
      </m.button>
    </div>
  );
}
