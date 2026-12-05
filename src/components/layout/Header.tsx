'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { m, AnimatePresence } from 'framer-motion';
import {
  HiOutlineShoppingBag,
  HiOutlineUser,
  HiOutlineMenuAlt3,
  HiOutlineX,
  HiOutlineCog,
} from 'react-icons/hi';
import { useCartStore } from '@/lib/stores/cartStore';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import Logo from '@/components/atelier/Logo';
import { siteName } from '@/lib/config';

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/boutique', label: 'Boutique' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const { openCart } = useCartStore();
  const count = useCartStore((s) => s.itemCount());
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      {/* ── Barre principale ─────────────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-papier/92 backdrop-blur-sm">
        <div className="max-w-[76rem] mx-auto px-4 sm:px-6 flex items-center justify-between h-[72px]">
          {/* Marque */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 flex-shrink-0 text-fil"
          >
            <Logo size={52} className="w-11 h-11 sm:w-[52px] sm:h-[52px]" />
            <span className="font-display text-xl sm:text-[1.45rem] leading-none">
              {siteName}
            </span>
          </Link>

          {/* Navigation desktop */}
          <nav
            className="hidden md:flex items-center gap-9"
            aria-label="Navigation principale"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={cn(
                  'text-[15px] pb-1 transition-colors hover:text-encre',
                  isActive(link.href) ? 'text-encre link-stitch' : 'text-fil/75'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions droite */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Desktop : compte. Démonstration — la page explique que la
                partie cliente demande une base de données. */}
            <Link
              href="/connexion"
              className="hidden md:flex items-center gap-1.5 text-[15px] text-fil/75 hover:text-encre transition-colors mr-3"
            >
              <HiOutlineUser className="w-4 h-4" />
              Connexion
            </Link>

            {/* Raccourci vers l'administration. Une vraie boutique ne
                l'afficherait pas ; ici c'est une pièce de la démonstration
                qu'on vient voir, d'où le pointillé du bandeau de démo. */}
            <Link
              href="/admin"
              className="hidden md:flex items-center gap-1.5 mr-2 rounded-[3px] border border-dashed border-encre/45 px-3 py-1.5 text-[13px] text-encre transition-colors hover:bg-encre hover:text-papier"
            >
              <HiOutlineCog className="w-4 h-4" />
              Administration
            </Link>

            {/* Panier */}
            <button
              onClick={openCart}
              className="relative flex items-center gap-2 pl-3 pr-2 py-2 text-fil hover:text-encre transition-colors"
              aria-label={`Panier, ${count} article${count !== 1 ? 's' : ''}`}
            >
              <HiOutlineShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline text-[15px]">Panier</span>
              <AnimatePresence>
                {count > 0 && (
                  <m.span
                    key="badge"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0 }}
                    className="grid place-items-center min-w-[22px] h-[22px] px-1 rounded-full bg-peche text-fil text-[11px] font-semibold leading-none ring-2 ring-papier tabular-nums"
                  >
                    {count > 9 ? '9+' : count}
                  </m.span>
                )}
              </AnimatePresence>
            </button>

            {/* Burger mobile */}
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden p-2.5 text-charcoal hover:text-encre transition-colors"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <HiOutlineX className="w-5 h-5" />
              ) : (
                <HiOutlineMenuAlt3 className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
        <div aria-hidden className="stitch-line text-fil/25" />
      </header>

      {/* ── Menu mobile (drawer drop-down) ───────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <m.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-30 bg-charcoal/20 backdrop-blur-[2px] md:hidden"
              onClick={() => setMenuOpen(false)}
              aria-hidden
            />

            {/* Panneau */}
            <m.nav
              key="drawer"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="fixed top-[73px] left-0 right-0 z-[39] tex-papier border-b border-border shadow-xl md:hidden"
            >
              <div className="max-w-7xl mx-auto px-4 py-3 space-y-0.5">
                {/* Liens principaux */}
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      'flex items-center px-3 py-3 font-display text-2xl transition-colors',
                      isActive(link.href)
                        ? 'text-encre'
                        : 'text-fil hover:text-encre'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Séparateur */}
                <div className="border-t border-border my-1 pt-1 space-y-0.5">
                  {[
                    { href: '/compte', label: 'Mon compte' },
                    { href: '/connexion', label: 'Connexion / Inscription' },
                    { href: '/admin', label: 'Administration' },
                    { href: '/demonstration', label: 'À propos de cette démo' },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center px-3 py-3 rounded-xl text-base text-text-muted hover:bg-cream hover:text-charcoal transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </m.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
