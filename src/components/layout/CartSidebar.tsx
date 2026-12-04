'use client';

import { m, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { HiOutlineX, HiOutlineTrash } from 'react-icons/hi';
import { Spool } from '@/components/atelier/Illustrations';
import { useCartStore } from '@/lib/stores/cartStore';
import { formatPrice } from '@/lib/utils';

export default function CartSidebar() {
  const { items, isOpen, closeCart, removeItem, updateQuantity } =
    useCartStore();
  const cartTotal = useCartStore((s) => s.total());

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <m.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-fil/40 backdrop-blur-[2px]"
          />

          {/* Panneau */}
          <m.aside
            key="panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md tex-papier shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Panier"
          >
            {/* En-tête */}
            <div className="relative flex items-center justify-between px-6 py-5">
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 stitch-line text-fil/25"
              />
              <h2 className="text-3xl text-fil">Votre panier</h2>
              <button
                onClick={closeCart}
                className="p-2 text-text-muted hover:text-encre transition-colors"
                aria-label="Fermer le panier"
              >
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            {/* Contenu */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-6">
                  <Spool className="w-20 h-20 text-encre/60" />
                  <p className="font-hand text-encre text-3xl">
                    Rien sur la table pour l’instant.
                  </p>
                  <Link
                    href="/boutique"
                    onClick={closeCart}
                    className="btn-primary"
                  >
                    Voir les créations
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-dashed divide-fil/20 px-6">
                  {items.map((item) => (
                    <li key={item.productId} className="py-5 flex gap-4">
                      {/* Image */}
                      <div className="w-20 h-20 bg-[#fbf7ee] p-1 shadow-[0_6px_14px_-8px_rgb(51_36_27/0.5)] -rotate-2 flex-shrink-0">
                        <Image
                          src={item.imageUrl || '/placeholder.jpg'}
                          alt={item.name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Infos */}
                      <div className="flex-1 min-w-0">
                        <p className="font-display text-lg text-fil leading-snug">
                          {item.name}
                        </p>
                        <p className="text-sm text-text-muted mt-1 tabular-nums">
                          {formatPrice(item.price)}
                        </p>

                        {/* Quantité */}
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center border-[1.5px] border-fil/25 bg-[#fbf7ee]">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.quantity - 1
                                )
                              }
                              className="w-7 h-7 flex items-center justify-center text-text-muted hover:text-charcoal transition-colors"
                              aria-label="Diminuer la quantité"
                            >
                              –
                            </button>
                            <span className="w-8 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.quantity + 1
                                )
                              }
                              className="w-7 h-7 flex items-center justify-center text-text-muted hover:text-charcoal transition-colors"
                              aria-label="Augmenter la quantité"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.productId)}
                            className="text-text-light hover:text-red-500 transition-colors"
                            aria-label="Supprimer"
                          >
                            <HiOutlineTrash className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Sous-total */}
                      <p className="text-sm font-semibold text-fil self-start pt-1 tabular-nums">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Pied - Total + CTA */}
            {items.length > 0 && (
              <div className="relative px-6 py-6 space-y-4 tex-kraft">
                <div className="flex justify-between items-center">
                  <span className="text-fil/80">Total</span>
                  <span className="text-3xl text-fil font-display tabular-nums">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
                <p className="text-sm text-fil/70">
                  Démonstration : la commande s’arrête à l’étape suivante.
                </p>
                <Link
                  href="/commande"
                  onClick={closeCart}
                  className="btn-primary w-full justify-center text-base py-4"
                >
                  Commander
                </Link>
                <button
                  onClick={closeCart}
                  className="block mx-auto w-fit text-fil link-stitch"
                >
                  Continuer mes achats
                </button>
              </div>
            )}
          </m.aside>
        </>
      )}
    </AnimatePresence>
  );
}
