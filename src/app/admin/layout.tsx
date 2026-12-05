import type { Metadata } from 'next';
import Link from 'next/link';
import AdminNav from '@/components/admin/AdminNav';
import DemoWriteToast from '@/components/demo/DemoWriteToast';
import { DEMO_TODAY } from '@/content/admin';

export const metadata: Metadata = {
  title: { default: 'Administration', template: '%s | Admin' },
  robots: 'noindex,nofollow',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminNav />

      <main className="min-w-0 flex-1 px-4 pb-8 pt-6 sm:px-6 sm:pb-10 lg:px-8 lg:pt-8">
        {/* Dit d'emblée ce que le visiteur regarde : les écrans de
            l'administration, remplis d'un jeu de données inventé. */}
        <div className="mb-6 rounded-xl border border-encre/25 bg-white px-4 py-3">
          <p className="text-sm text-charcoal">
            <span className="font-medium">
              Administration de démonstration.
            </span>{' '}
            Ce sont les écrans du site livré à la cliente, remplis d’un
            instantané fictif arrêté au{' '}
            {DEMO_TODAY.toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
            . Rien n’est enregistré : les boutons vous le diront.
          </p>
          <Link
            href="/demonstration"
            className="mt-1 inline-block text-xs text-encre underline decoration-dashed underline-offset-2"
          >
            Ce qui marche et ce qui ne marche pas dans cette démo
          </Link>
        </div>

        {children}
      </main>

      <DemoWriteToast />
    </div>
  );
}
