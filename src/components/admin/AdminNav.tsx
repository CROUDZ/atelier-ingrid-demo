'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import {
  HiOutlineHome,
  HiOutlineShoppingBag,
  HiOutlineTag,
  HiOutlineLogout,
  HiOutlineExternalLink,
  HiOutlineUsers,
  HiOutlineChartBar,
  HiOutlineStar,
  HiOutlineTicket,
  HiOutlineArrowCircleLeft,
  HiOutlinePuzzle,
  HiOutlineUserGroup,
  HiOutlineMail,
  HiOutlineChatAlt2,
  HiOutlineMenu,
  HiOutlineX,
} from 'react-icons/hi';
import { cn } from '@/lib/utils';
import { siteName } from '@/lib/config';
import { useDemoWrite } from '@/lib/stores/demoStore';

const navSections = [
  {
    title: 'Boutique',
    links: [
      {
        href: '/admin',
        label: 'Tableau de bord',
        icon: HiOutlineHome,
        exact: true,
      },
      { href: '/admin/produits', label: 'Produits', icon: HiOutlineTag },
      {
        href: '/admin/commandes',
        label: 'Commandes',
        icon: HiOutlineShoppingBag,
      },
      {
        href: '/admin/retours',
        label: 'Retours',
        icon: HiOutlineArrowCircleLeft,
      },
      {
        href: '/admin/promotions',
        label: 'Promotions',
        icon: HiOutlineTicket,
      },
    ],
  },
  {
    title: 'Clients',
    links: [
      {
        href: '/admin/utilisateurs',
        label: 'Utilisateurs',
        icon: HiOutlineUsers,
      },
      {
        href: '/admin/demandes',
        label: 'Demandes',
        icon: HiOutlineChatAlt2,
      },
      {
        href: '/admin/parrainage',
        label: 'Parrainage',
        icon: HiOutlineUserGroup,
      },
      { href: '/admin/avis', label: 'Avis clients', icon: HiOutlineStar },
      { href: '/admin/emails', label: 'Emails', icon: HiOutlineMail },
    ],
  },
  {
    title: 'Analyse',
    links: [
      {
        href: '/admin/stats',
        label: 'Statistiques',
        icon: HiOutlineChartBar,
      },
    ],
  },
  {
    title: 'Configuration',
    links: [
      { href: '/admin/tiers', label: 'Services tiers', icon: HiOutlinePuzzle },
    ],
  },
];

const allLinks = navSections.flatMap((s) => s.links);

function NavFooter({ onNavigate }: { onNavigate: () => void }) {
  const refuse = useDemoWrite((s) => s.refuse);

  return (
    <div className="space-y-1 border-t border-linen/10 px-3 pb-4 pt-4">
      <Link
        href="/"
        onClick={onNavigate}
        className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-linen/50 transition-colors hover:bg-linen/10 hover:text-linen"
      >
        <HiOutlineExternalLink className="h-5 w-5 flex-shrink-0" />
        Voir le site
      </Link>
      {/* Démonstration : il n'y a pas de session, donc rien à fermer. */}
      <button
        onClick={() => refuse('Déconnexion')}
        className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-linen/50 transition-colors hover:bg-linen/10 hover:text-linen"
      >
        <HiOutlineLogout className="h-5 w-5 flex-shrink-0" />
        Déconnexion
      </button>
    </div>
  );
}

function NavLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <nav className="flex-1 overflow-y-auto px-3 py-4">
      <div className="space-y-5">
        {navSections.map((section) => (
          <div key={section.title}>
            <div className="px-4 pb-1.5">
              <p className="text-[10px] uppercase tracking-[0.15em] text-linen/30">
                {section.title}
              </p>
            </div>
            <div className="space-y-0.5">
              {section.links.map(({ href, label, icon: Icon, exact }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={onNavigate}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors',
                    isActive(href, exact)
                      ? 'bg-linen/15 text-linen'
                      : 'text-linen/60 hover:bg-linen/10 hover:text-linen'
                  )}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </nav>
  );
}

function Brand() {
  return (
    <>
      <p className="font-display text-2xl text-linen">{siteName}</p>
      <p className="mt-0.5 text-xs uppercase tracking-[0.15em] text-linen/40">
        Administration
      </p>
    </>
  );
}

export default function AdminNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentLink = allLinks.find((l) =>
    l.exact ? pathname === l.href : pathname.startsWith(l.href)
  );

  return (
    <>
      {/* ── Colonne de gauche (lg+) ───────────────────────────────
          Collante sous l'en-tête du site, qui fait 72 px de haut. */}
      <aside className="sticky top-[72px] hidden h-[calc(100dvh-72px)] w-64 flex-shrink-0 flex-col self-start bg-charcoal text-linen lg:flex">
        <div className="flex-shrink-0 border-b border-linen/10 px-6 py-5">
          <Brand />
        </div>
        <NavLinks onNavigate={() => undefined} />
        <NavFooter onNavigate={() => undefined} />
      </aside>

      {/* ── Barre mobile / tablette (< lg) ───────────────────────── */}
      <div className="sticky top-[72px] z-20 border-b border-linen/10 bg-charcoal shadow-lg lg:hidden">
        <div className="flex h-11 items-center justify-between px-4">
          <div className="flex min-w-0 items-center gap-2 text-sm text-linen/70">
            {currentLink ? (
              <>
                <currentLink.icon className="h-4 w-4 flex-shrink-0 text-linen/50" />
                <span className="truncate">{currentLink.label}</span>
              </>
            ) : (
              <span className="text-linen/50">Administration</span>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className="flex flex-shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-linen/70 transition-colors hover:bg-linen/10 hover:text-linen"
            aria-label="Ouvrir le menu admin"
          >
            <HiOutlineMenu className="h-4 w-4" />
            Menu
          </button>
        </div>
      </div>

      {/* ── Tiroir mobile ────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <m.div
              key="admin-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[45] bg-black/50 backdrop-blur-sm lg:hidden"
              aria-hidden
            />

            <m.div
              key="admin-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed bottom-0 left-0 top-0 z-[46] flex w-72 flex-col bg-charcoal text-linen shadow-2xl lg:hidden"
            >
              <div className="flex flex-shrink-0 items-center justify-between border-b border-linen/10 px-6 pb-4 pt-5">
                <div>
                  <Brand />
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg p-2 text-linen/50 transition-colors hover:bg-linen/10 hover:text-linen"
                  aria-label="Fermer le menu"
                >
                  <HiOutlineX className="h-5 w-5" />
                </button>
              </div>

              <NavLinks onNavigate={() => setMobileOpen(false)} />
              <NavFooter onNavigate={() => setMobileOpen(false)} />
            </m.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
