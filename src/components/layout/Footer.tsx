import Link from 'next/link';
import { HiOutlineMail } from 'react-icons/hi';
import { FrenchFlag } from '@/components/atelier/Illustrations';
import Logo from '@/components/atelier/Logo';
import WovenLabel from '@/components/atelier/WovenLabel';
import { portfolio, siteName } from '@/lib/config';

/**
 * Lisière : le bord d'un coupon de tissu, où le fabricant imprime son nom
 * et les pastilles de contrôle des couleurs.
 */
function Selvage() {
  const dots = ['#e59e78', '#7d9470', '#2c3f8f', '#d8c19c', '#b8653f'];
  const unit = (
    <span className="flex shrink-0 items-center gap-5 pr-5">
      <span className="font-display text-[15px] text-papier/85 whitespace-nowrap">
        {siteName}
      </span>
      <span className="text-[13px] text-papier/60 whitespace-nowrap">
        cousu main, pièce par pièce
      </span>
      <span className="flex gap-1.5">
        {dots.map((c) => (
          <span
            key={c}
            className="block h-2.5 w-2.5 rounded-full"
            style={{ background: c }}
          />
        ))}
      </span>
    </span>
  );
  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-b border-papier/10 py-3"
    >
      {/* Trous de la rame, le long du bord */}
      <div
        className="absolute inset-x-0 top-0 h-1.5"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgb(245 239 227 / .25) 1.2px, transparent 1.6px)',
          backgroundSize: '14px 6px',
        }}
      />
      <div className="flex w-max pt-1">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i}>{unit}</span>
        ))}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-fil text-papier/80 mt-0">
      <Selvage />

      <div className="max-w-[76rem] mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Marque */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4 text-papier">
              <Logo size={72} />
              <p className="font-display text-3xl">{siteName}</p>
            </div>
            <p className="mt-5 max-w-[30rem] leading-relaxed text-papier/65">
              Créations couture faites à la main, en petites quantités et
              souvent sur commande. Boutique de démonstration : les pièces et
              les prix sont fictifs.
            </p>
            <WovenLabel tone="peche" className="mt-7">
              Fabriqué en France
              <FrenchFlag className="w-4 h-3 rounded-[1px]" />
            </WovenLabel>
          </div>

          {/* Navigation */}
          <nav
            className="md:col-span-3 md:col-start-7"
            aria-label="Pied de page"
          >
            <p className="font-hand text-peche text-2xl mb-3">La boutique</p>
            <ul className="space-y-2.5">
              {[
                { href: '/boutique', label: 'Toutes les créations' },
                { href: '/contact', label: 'Pièce sur mesure' },
                { href: '/a-propos', label: 'L’atelier' },
                { href: '/demonstration', label: 'À propos de cette démo' },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="hover:text-papier transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="font-hand text-peche text-2xl mb-3">Une question ?</p>
            <a
              href={`${portfolio.url}/#contact`}
              className="inline-flex items-center gap-2 hover:text-papier transition-colors"
            >
              <HiOutlineMail className="w-4 h-4 shrink-0" />
              Écrire au développeur
            </a>
            <p className="mt-3 text-papier/60 leading-relaxed">
              L’atelier présenté ici n’existe pas : les messages laissés sur le
              site ne sont envoyés à personne.
            </p>
          </div>
        </div>

        <div className="mt-14 pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-sm text-papier/45 relative">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 stitch-line text-papier/20"
          />
          <p>
            © {new Date().getFullYear()} {siteName}, boutique fictive. Site créé
            par{' '}
            <a
              href="https://www.giovweb.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-papier/80 transition-colors"
            >
              giovweb
            </a>
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link
              href="/mentions-legales"
              className="hover:text-papier/80 transition-colors"
            >
              Mentions légales
            </Link>
            <Link
              href="/cgv"
              className="hover:text-papier/80 transition-colors"
            >
              CGV
            </Link>
            <Link
              href="/conditions-d-utilisation"
              className="hover:text-papier/80 transition-colors"
            >
              Conditions d’utilisation
            </Link>
            <Link
              href="/politique-de-confidentialite"
              className="hover:text-papier/80 transition-colors"
            >
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
