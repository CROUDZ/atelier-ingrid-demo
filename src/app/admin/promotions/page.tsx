import Link from 'next/link';
import type { Metadata } from 'next';
import { DEMO_TODAY, promoCodes } from '@/content/admin';
import PromoCodesClient from '@/components/admin/PromoCodesClient';

export const metadata: Metadata = { title: 'Codes promo & promotions' };

export default function AdminPromotionsPage() {
  const activeCount = promoCodes.filter((c) => c.active).length;
  const expiredCount = promoCodes.filter(
    (c) => c.expiresAt !== null && c.expiresAt < DEMO_TODAY
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Codes promo &amp; promotions
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            {promoCodes.length} code{promoCodes.length !== 1 ? 's' : ''} au
            total · {activeCount} actif{activeCount !== 1 ? 's' : ''}
          </p>
        </div>
        <Link
          href="/admin/promotions/nouveau"
          className="flex flex-shrink-0 items-center gap-2 rounded-lg bg-charcoal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brown"
        >
          + Nouveau code
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-center">
          <p className="text-2xl font-bold text-gray-900">
            {promoCodes.length}
          </p>
          <p className="mt-0.5 text-xs text-gray-400">Total</p>
        </div>
        <div
          className={`rounded-xl border bg-white p-4 text-center ${activeCount > 0 ? 'border-green-200' : 'border-gray-200'}`}
        >
          <p
            className={`text-2xl font-bold ${activeCount > 0 ? 'text-green-600' : 'text-gray-900'}`}
          >
            {activeCount}
          </p>
          <p className="mt-0.5 text-xs text-gray-400">Actifs</p>
        </div>
        <div
          className={`rounded-xl border bg-white p-4 text-center ${expiredCount > 0 ? 'border-red-200' : 'border-gray-200'}`}
        >
          <p
            className={`text-2xl font-bold ${expiredCount > 0 ? 'text-red-500' : 'text-gray-900'}`}
          >
            {expiredCount}
          </p>
          <p className="mt-0.5 text-xs text-gray-400">Expirés</p>
        </div>
      </div>

      <PromoCodesClient codes={promoCodes} />
    </div>
  );
}
