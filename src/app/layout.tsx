import type { Metadata } from 'next';
import { Young_Serif, Work_Sans, Reenie_Beanie } from 'next/font/google';
import '@/styles/globals.css';
import ClientProviders from '@/components/ClientProviders';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartSidebar from '@/components/layout/CartSidebar';
import DemoBanner from '@/components/demo/DemoBanner';
import { baseUrl, siteName } from '@/lib/config';

const metadataBase = new URL(baseUrl);

const display = Young_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--nf-display',
  display: 'swap',
});

const sans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--nf-sans',
  display: 'swap',
});

// Écriture au crayon : annotations de patron
const hand = Reenie_Beanie({
  subsets: ['latin'],
  weight: '400',
  variable: '--nf-hand',
  display: 'swap',
});

const description =
  'Boutique de démonstration : la copie publique, sans données réelles, ' +
  "d'une boutique en ligne de couture artisanale.";

export const metadata: Metadata = {
  title: {
    default: `${siteName} - boutique de démonstration`,
    template: `%s | ${siteName}`,
  },
  description,
  metadataBase,
  // Une démonstration n'a rien à faire dans les résultats de recherche :
  // elle ferait doublon avec la vraie boutique.
  robots: { index: false, follow: false },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: '/',
    siteName,
    title: `${siteName} - boutique de démonstration`,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteName} - boutique de démonstration`,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${sans.variable} ${hand.variable}`}
    >
      <body className="tex-papier">
        <ClientProviders>
          <DemoBanner />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartSidebar />
        </ClientProviders>
      </body>
    </html>
  );
}
