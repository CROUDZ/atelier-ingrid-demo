import Link from 'next/link';
import { formatDate, formatPrice } from '@/lib/utils';
import { DEMO_TODAY, getDashboard } from '@/content/admin';

const STATUS_CONFIG: Record<string, { label: string; dot: string }> = {
  PENDING: { label: 'En attente', dot: 'bg-amber-400' },
  PROCESSING: { label: 'En fabrication', dot: 'bg-blue-400' },
  SHIPPED: { label: 'Expédiée', dot: 'bg-purple-400' },
  DELIVERED: { label: 'Livrée', dot: 'bg-green-400' },
  CANCELLED: { label: 'Annulée', dot: 'bg-red-400' },
};

export default function AdminDashboard() {
  const data = getDashboard();
  const hasAlerts = data.pendingOrders > 0 || data.pendingReviews > 0;

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
          Tableau de bord
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          {DEMO_TODAY.toLocaleDateString('fr-FR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </p>
      </div>

      {/* ── Alertes ─────────────────────────────────────────────── */}
      {hasAlerts && (
        <div className="space-y-2 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-amber-700">
            À traiter
          </p>
          {data.pendingOrders > 0 && (
            <Link
              href="/admin/commandes"
              className="group flex items-center justify-between rounded-lg bg-white px-4 py-3 transition-shadow hover:shadow-sm"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />
                <span className="truncate text-sm font-medium text-gray-700">
                  {data.pendingOrders} commande
                  {data.pendingOrders > 1 ? 's' : ''} en attente
                </span>
              </div>
              <span className="ml-2 flex-shrink-0 text-xs text-blue-500 group-hover:underline">
                Voir →
              </span>
            </Link>
          )}
          {data.pendingReviews > 0 && (
            <Link
              href="/admin/avis"
              className="group flex items-center justify-between rounded-lg bg-white px-4 py-3 transition-shadow hover:shadow-sm"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="h-2 w-2 shrink-0 rounded-full bg-blue-400" />
                <span className="truncate text-sm font-medium text-gray-700">
                  {data.pendingReviews} avis client
                  {data.pendingReviews > 1 ? 's' : ''} à modérer
                </span>
              </div>
              <span className="ml-2 flex-shrink-0 text-xs text-blue-500 group-hover:underline">
                Modérer →
              </span>
            </Link>
          )}
        </div>
      )}

      {/* ── Chiffres clés ────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          {
            label: 'CA ce mois',
            value: formatPrice(data.revenueMonth),
            sub: 'Livré + expédié',
          },
          {
            label: 'Commandes',
            value: String(data.ordersMonth),
            sub: 'Ce mois',
          },
          {
            label: 'Produits actifs',
            value: String(data.activeProducts),
            sub: 'En ligne',
          },
          {
            label: 'Avis en attente',
            value: String(data.pendingReviews),
            sub: 'À modérer',
            highlight: data.pendingReviews > 0,
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5"
          >
            <p className="mb-2 text-[10px] uppercase leading-tight tracking-wider text-gray-400 sm:text-[11px]">
              {card.label}
            </p>
            <p
              className={`text-xl font-bold sm:text-2xl ${card.highlight ? 'text-amber-500' : 'text-gray-900'}`}
            >
              {card.value}
            </p>
            <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
              {card.sub}
            </p>
          </div>
        ))}
      </div>

      {/* ── Dernières commandes ───────────────────────────────────── */}
      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4 sm:px-6">
          <h2 className="text-sm font-semibold text-gray-900">
            Dernières commandes
          </h2>
          <Link
            href="/admin/commandes"
            className="flex-shrink-0 text-xs text-blue-500 hover:underline"
          >
            Voir tout →
          </Link>
        </div>
        <ul className="divide-y divide-gray-50">
          {data.recentOrders.map((order) => (
            <li
              key={order.id}
              className="flex items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-900">
                  {order.firstName} {order.lastName}
                </p>
                <p className="mt-0.5 text-xs text-gray-400">
                  {formatDate(order.createdAt)}
                </p>
              </div>
              <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3">
                <span className="text-sm font-medium text-gray-700">
                  {formatPrice(order.total)}
                </span>
                <div className="hidden items-center gap-1.5 sm:flex">
                  <span
                    className={`h-2 w-2 rounded-full ${STATUS_CONFIG[order.status].dot}`}
                  />
                  <span className="text-xs text-gray-400">
                    {STATUS_CONFIG[order.status].label}
                  </span>
                </div>
                <span
                  className={`h-2.5 w-2.5 flex-shrink-0 rounded-full sm:hidden ${STATUS_CONFIG[order.status].dot}`}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Actions rapides ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Link
          href="/admin/produits/nouveau"
          className="flex items-center justify-center gap-2 rounded-xl bg-charcoal py-3 text-sm font-medium text-white transition-colors hover:bg-brown sm:py-3.5"
        >
          + Ajouter un produit
        </Link>
        <Link
          href="/admin/commandes"
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 sm:py-3.5"
        >
          Gérer les commandes
        </Link>
        <Link
          href="/admin/stats"
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 sm:py-3.5"
        >
          Voir les statistiques
        </Link>
      </div>
    </div>
  );
}
