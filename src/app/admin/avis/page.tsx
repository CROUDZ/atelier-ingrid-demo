import Link from 'next/link';
import type { Metadata } from 'next';
import { adminReviews } from '@/content/admin';
import AvisClient from '@/components/admin/AvisClient';

export const metadata: Metadata = { title: 'Avis clients' };

const FILTERS = [
  { value: 'all', label: 'Tous' },
  { value: 'pending', label: 'En attente' },
  { value: 'approved', label: 'Approuvés' },
];

export default async function AdminAvisPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const params = await searchParams;
  const filter = ['all', 'pending', 'approved'].includes(params.filter ?? '')
    ? (params.filter ?? 'all')
    : 'all';

  const pendingCount = adminReviews.filter((r) => !r.approved).length;
  const approvedCount = adminReviews.filter((r) => r.approved).length;
  const avgRating = (
    adminReviews.reduce((s, r) => s + r.rating, 0) / adminReviews.length
  ).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Avis clients</h1>
        <p className="mt-1 text-sm text-gray-400">
          {adminReviews.length} avis au total · note moyenne {avgRating}/5
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-center">
          <p className="text-2xl font-bold text-gray-900">
            {adminReviews.length}
          </p>
          <p className="mt-0.5 text-xs text-gray-400">Total</p>
        </div>
        <div
          className={`rounded-xl border bg-white p-4 text-center ${pendingCount > 0 ? 'border-amber-200' : 'border-gray-200'}`}
        >
          <p
            className={`text-2xl font-bold ${pendingCount > 0 ? 'text-amber-500' : 'text-gray-900'}`}
          >
            {pendingCount}
          </p>
          <p className="mt-0.5 text-xs text-gray-400">En attente</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-center">
          <p className="text-2xl font-bold text-green-600">{approvedCount}</p>
          <p className="mt-0.5 text-xs text-gray-400">Publiés</p>
        </div>
      </div>

      <div className="flex w-fit gap-1 rounded-lg border border-gray-200 bg-white p-1">
        {FILTERS.map((f) => (
          <Link
            key={f.value}
            href={`?filter=${f.value}`}
            className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === f.value
                ? 'bg-charcoal text-white'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            {f.label}
            {f.value === 'pending' && pendingCount > 0 && (
              <span className="ml-1.5 rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] text-white">
                {pendingCount}
              </span>
            )}
          </Link>
        ))}
      </div>

      <AvisClient reviews={adminReviews} filter={filter} />
    </div>
  );
}
