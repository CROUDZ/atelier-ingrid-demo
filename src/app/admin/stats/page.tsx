import Link from 'next/link';
import type { Metadata } from 'next';
import {
  DEMO_TODAY,
  getAnalytics,
  paidOrdersSince,
  promoCodes,
} from '@/content/admin';

export const metadata: Metadata = { title: 'Statistiques' };

// ── Helpers ─────────────────────────────────────────────────────────────────

const PAGE_LABELS: Record<string, string> = {
  '/': 'Accueil',
  '/boutique': 'Boutique',
  '/contact': 'Contact',
  '/connexion': 'Connexion',
  '/inscription': 'Inscription',
  '/commande': 'Commande',
  '/commande/confirmation': 'Confirmation commande',
  '/compte': 'Mon compte',
  '/compte/commandes': 'Mes commandes',
  '/a-propos': 'À propos',
};

function pageLabel(path: string): string {
  if (PAGE_LABELS[path]) return PAGE_LABELS[path];
  if (path.startsWith('/boutique/'))
    return `Produit - ${path.replace('/boutique/', '')}`;
  if (path.startsWith('/compte/'))
    return `Compte - ${path.replace('/compte/', '') || 'accueil'}`;
  return path;
}

const COUNTRY_NAMES: Record<string, string> = {
  FR: 'France',
  BE: 'Belgique',
  CH: 'Suisse',
  CA: 'Canada',
  LU: 'Luxembourg',
  DE: 'Allemagne',
};

function flagEmoji(code: string): string {
  return [...code.toUpperCase()]
    .map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65))
    .join('');
}

function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return s > 0 ? `${m}m ${s}s` : `${m}m`;
}

function pct(value: number, total: number): number {
  return total > 0 ? Math.round((value / total) * 100) : 0;
}

// ── Page ────────────────────────────────────────────────────────────────────

export default async function AdminStatsPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string }>;
}) {
  const params = await searchParams;
  const period = [7, 30, 90].includes(Number(params.period))
    ? Number(params.period)
    : 30;
  const data = getAnalytics(period);

  const maxViews = Math.max(...data.topPages.map((p) => p.count), 1);
  const maxCountry = Math.max(...data.byCountry.map((c) => c.count), 1);
  const maxTrend = Math.max(...data.trend.map((d) => d.visitors), 1);
  const maxDuration = Math.max(
    ...data.pageDurations.map((p) => p.avgDuration),
    1
  );

  return (
    <div className="space-y-6">
      {/* Header + filtre période */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Statistiques</h1>
          <p className="mt-1 text-sm text-gray-400">
            Comportement des visiteurs sur le site public
          </p>
        </div>
        <div className="flex gap-1 rounded-lg border border-gray-200 bg-white p-1">
          {[
            { label: '7 j', value: 7 },
            { label: '30 j', value: 30 },
            { label: '90 j', value: 90 },
          ].map((p) => (
            <Link
              key={p.value}
              href={`?period=${p.value}`}
              className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
                period === p.value
                  ? 'bg-charcoal text-white'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {p.label}
            </Link>
          ))}
        </div>
      </div>

      {/* ── KPI ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: 'Visiteurs uniques',
            value: data.totalSessions.toLocaleString('fr-FR'),
            sub: `Sur ${period} jours`,
            icon: '👤',
          },
          {
            label: 'Pages vues',
            value: data.totalViews.toLocaleString('fr-FR'),
            sub: `${data.avgPagesPerSession} pages / session`,
            icon: '👁',
          },
          {
            label: 'Durée moy. / session',
            value: formatDuration(data.avgSessionDuration),
            sub: 'Temps passé sur le site',
            icon: '⏱',
          },
          {
            label: 'Taux de rebond',
            value: `${data.bounceRate}%`,
            sub: 'Sessions avec 1 seule page',
            icon: '↩',
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <div className="mb-2 flex items-start justify-between">
              <p className="text-[11px] uppercase tracking-wider text-gray-400">
                {kpi.label}
              </p>
              <span className="text-lg">{kpi.icon}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
            <p className="mt-1 text-xs text-gray-400">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* ── Tendance visiteurs ────────────────────────────────── */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-1 text-sm font-semibold text-gray-900">
          Visiteurs dans le temps
        </h2>
        <p className="mb-5 text-xs text-gray-400">
          {period === 90
            ? 'Par semaine'
            : period === 30
              ? 'Par jour (30 jours)'
              : 'Par jour (7 jours)'}
        </p>
        <div
          className="flex items-end gap-1 overflow-x-auto pb-2"
          style={{ height: '120px' }}
        >
          {data.trend.map((d, i) => {
            const h = Math.max(
              (d.visitors / maxTrend) * 100,
              d.visitors > 0 ? 5 : 0
            );
            return (
              <div
                key={i}
                className="flex min-w-[24px] flex-1 flex-col items-center justify-end gap-1"
                style={{ height: '100px' }}
              >
                <div
                  className="w-full cursor-default rounded-t-sm bg-tan transition-colors hover:bg-terracotta"
                  style={{ height: `${h}%` }}
                  title={`${d.label} : ${d.visitors} visiteur(s), ${d.views} pages vues`}
                />
                {data.trend.length <= 14 && (
                  <span className="shrink-0 text-center text-[9px] leading-tight text-gray-400">
                    {d.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        {data.trend.length > 14 && (
          <div className="mt-2 flex justify-between text-[10px] text-gray-400">
            <span>{data.trend[0].label}</span>
            <span>{data.trend[Math.floor(data.trend.length / 2)].label}</span>
            <span>{data.trend[data.trend.length - 1].label}</span>
          </div>
        )}
      </div>

      {/* ── Top pages + Localisation ─────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-4 text-sm font-semibold text-gray-900">
            Pages les plus visitées
          </h2>
          <div className="space-y-3">
            {data.topPages.map((p, i) => (
              <div key={p.path} className="flex items-center gap-3">
                <span className="w-4 shrink-0 text-[11px] text-gray-400">
                  {i + 1}
                </span>
                <span
                  className="min-w-0 flex-1 truncate text-xs text-gray-700"
                  title={p.path}
                >
                  {pageLabel(p.path)}
                </span>
                <div className="h-1.5 w-24 shrink-0 rounded-full bg-gray-100">
                  <div
                    className="h-1.5 rounded-full bg-tan"
                    style={{ width: `${pct(p.count, maxViews)}%` }}
                  />
                </div>
                <span className="w-8 shrink-0 text-right text-xs font-semibold text-gray-700">
                  {p.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-1 text-sm font-semibold text-gray-900">
            Localisation
          </h2>
          <p className="mb-4 text-[11px] text-gray-400">
            Pays d&apos;origine des visiteurs (via IP)
          </p>
          <div className="space-y-3">
            {data.byCountry.map((c) => (
              <div key={c.country} className="flex items-center gap-3">
                <span className="shrink-0 text-base">
                  {flagEmoji(c.country)}
                </span>
                <span className="flex-1 text-xs text-gray-700">
                  {COUNTRY_NAMES[c.country] ?? c.country}
                </span>
                <div className="h-1.5 w-24 shrink-0 rounded-full bg-gray-100">
                  <div
                    className="h-1.5 rounded-full bg-blue-300"
                    style={{ width: `${pct(c.count, maxCountry)}%` }}
                  />
                </div>
                <span className="w-8 shrink-0 text-right text-xs font-semibold text-gray-700">
                  {c.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Temps passé par page ──────────────────────────────── */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-1 text-sm font-semibold text-gray-900">
          Temps moyen passé par page
        </h2>
        <p className="mb-4 text-[11px] text-gray-400">
          Pages avec au moins une durée enregistrée
        </p>
        <div className="space-y-3">
          {data.pageDurations.map((p) => (
            <div key={p.path} className="flex items-center gap-3">
              <span
                className="min-w-0 flex-1 truncate text-xs text-gray-700"
                title={p.path}
              >
                {pageLabel(p.path)}
              </span>
              <div className="h-1.5 w-32 shrink-0 rounded-full bg-gray-100">
                <div
                  className="h-1.5 rounded-full bg-emerald-400"
                  style={{ width: `${pct(p.avgDuration, maxDuration)}%` }}
                />
              </div>
              <span className="w-12 shrink-0 text-right text-xs font-semibold text-gray-700">
                {formatDuration(p.avgDuration)}
              </span>
              <span className="w-14 shrink-0 text-right text-[10px] text-gray-400">
                ({p.views} vues)
              </span>
            </div>
          ))}
        </div>
      </div>

      <PromoStatsSection period={period} />
    </div>
  );
}

function PromoStatsSection({ period }: { period: number }) {
  const paidOrders = paidOrdersSince(period);
  const ordersWithPromo = paidOrders.filter((o) => o.promoCode !== null);
  const ordersWithoutPromo = paidOrders.filter((o) => o.promoCode === null);

  const adoptionRate = pct(ordersWithPromo.length, paidOrders.length);
  const totalDiscount = ordersWithPromo.reduce(
    (s, o) => s + (o.discountAmount ?? 0),
    0
  );
  const avgOrderWithPromo =
    ordersWithPromo.length > 0
      ? ordersWithPromo.reduce((s, o) => s + o.total, 0) /
        ordersWithPromo.length
      : 0;
  const avgOrderWithout =
    ordersWithoutPromo.length > 0
      ? ordersWithoutPromo.reduce((s, o) => s + o.total, 0) /
        ordersWithoutPromo.length
      : 0;

  const in7days = new Date(DEMO_TODAY.getTime() + 7 * 24 * 3600 * 1000);
  const activeCodes = promoCodes.filter(
    (c) => c.active && !(c.expiresAt && c.expiresAt < DEMO_TODAY)
  );
  const expiringSoon = activeCodes.filter(
    (c) => c.expiresAt && c.expiresAt >= DEMO_TODAY && c.expiresAt <= in7days
  );
  const saturatedCodes = promoCodes.filter(
    (c) => c.maxUses !== null && c.usedCount >= c.maxUses
  );

  const codesWithPeriodData = promoCodes
    .map((c) => {
      const used = ordersWithPromo.filter((o) => o.promoCode === c.code);
      return {
        ...c,
        periodUses: used.length,
        periodDiscount: used.reduce((s, o) => s + (o.discountAmount ?? 0), 0),
        avgOrder:
          used.length > 0
            ? used.reduce((s, o) => s + o.total, 0) / used.length
            : 0,
      };
    })
    .filter((c) => c.periodUses > 0 || c.usedCount > 0)
    .sort((a, b) => b.periodUses - a.periodUses)
    .slice(0, 8);

  const maxUses = Math.max(...codesWithPeriodData.map((c) => c.periodUses), 1);

  const dormant = promoCodes.filter(
    (c) =>
      c.active &&
      !(c.expiresAt && c.expiresAt < DEMO_TODAY) &&
      c.usedCount === 0
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 pt-2">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="px-2 text-xs font-semibold uppercase tracking-widest text-gray-400">
          Promotions &amp; codes promo
        </span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: 'Commandes avec promo',
            value: String(ordersWithPromo.length),
            sub: `${adoptionRate}% des commandes`,
            icon: '🎟',
            highlight: ordersWithPromo.length > 0,
          },
          {
            label: 'Total réductions accordées',
            value: `${totalDiscount.toFixed(2)} €`,
            sub: `Sur ${period} jours`,
            icon: '💸',
            highlight: false,
          },
          {
            label: 'Panier moy. avec promo',
            value:
              avgOrderWithPromo > 0 ? `${avgOrderWithPromo.toFixed(2)} €` : '-',
            sub:
              avgOrderWithout > 0
                ? `Sans promo : ${avgOrderWithout.toFixed(2)} €`
                : 'Pas de données',
            icon: '🛒',
            highlight: avgOrderWithPromo > avgOrderWithout,
          },
          {
            label: 'Codes expirant < 7 j',
            value: String(expiringSoon.length),
            sub: `${saturatedCodes.length} épuisé(s)`,
            icon: '⏳',
            highlight: expiringSoon.length > 0,
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className={`rounded-xl border bg-white p-5 ${kpi.highlight ? 'border-amber-200' : 'border-gray-200'}`}
          >
            <div className="mb-2 flex items-start justify-between">
              <p className="text-[11px] uppercase leading-tight tracking-wider text-gray-400">
                {kpi.label}
              </p>
              <span className="text-lg">{kpi.icon}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
            <p className="mt-1 text-xs text-gray-400">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Comparaison panier moyen */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-1 text-sm font-semibold text-gray-900">
          Impact sur le panier moyen
        </h2>
        <p className="mb-5 text-[11px] text-gray-400">
          Commandes payées sur la période
        </p>
        {avgOrderWithout === 0 && avgOrderWithPromo === 0 ? (
          <div className="flex h-24 items-center justify-center text-sm text-gray-400">
            Aucune commande payée sur la période
          </div>
        ) : (
          <div className="space-y-4 pt-2">
            {[
              {
                label: 'Sans code promo',
                value: avgOrderWithout,
                count: ordersWithoutPromo.length,
                color: 'bg-blue-300',
              },
              {
                label: 'Avec code promo',
                value: avgOrderWithPromo,
                count: ordersWithPromo.length,
                color: 'bg-amber-300',
              },
            ].map((row) => {
              const maxVal = Math.max(avgOrderWithout, avgOrderWithPromo, 1);
              return (
                <div key={row.label}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-xs text-gray-600">{row.label}</span>
                    <span className="text-xs font-semibold text-gray-900">
                      {row.value > 0 ? `${row.value.toFixed(2)} €` : '-'}
                      <span className="ml-1.5 font-normal text-gray-400">
                        ({row.count} cmd)
                      </span>
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-gray-100">
                    <div
                      className={`h-3 rounded-full ${row.color} transition-all`}
                      style={{
                        width: `${row.value > 0 ? pct(row.value, maxVal) : 0}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Performance par code */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-1 text-sm font-semibold text-gray-900">
          Performance par code promo
        </h2>
        <p className="mb-4 text-[11px] text-gray-400">
          Classés par utilisations sur la période · Total de tous les codes :{' '}
          {promoCodes.length}
        </p>

        <div className="space-y-4">
          {codesWithPeriodData.map((c) => {
            const isExpired = c.expiresAt && c.expiresAt < DEMO_TODAY;
            const isSaturated = c.maxUses !== null && c.usedCount >= c.maxUses;
            const statusCls = !c.active
              ? 'bg-gray-100 text-gray-500'
              : isExpired
                ? 'bg-red-100 text-red-600'
                : isSaturated
                  ? 'bg-orange-100 text-orange-600'
                  : 'bg-green-100 text-green-700';
            const label = !c.active
              ? 'Désactivé'
              : isExpired
                ? 'Expiré'
                : isSaturated
                  ? 'Épuisé'
                  : 'Actif';

            return (
              <div key={c.code} className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="w-28 shrink-0 font-mono text-sm font-semibold tracking-wider text-gray-900">
                    {c.code}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${statusCls}`}
                  >
                    {label}
                  </span>
                  <span className="text-xs text-gray-500">
                    {c.type === 'PERCENTAGE'
                      ? `−${c.value}%`
                      : `−${c.value.toFixed(2)} €`}
                  </span>
                  <span className="ml-auto text-xs text-gray-400">
                    {c.periodUses} cmd · {c.periodDiscount.toFixed(2)} € réduits
                    · panier moy.{' '}
                    {c.avgOrder > 0 ? `${c.avgOrder.toFixed(2)} €` : '-'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 flex-1 rounded-full bg-gray-100">
                    <div
                      className="h-2 rounded-full bg-amber-300"
                      style={{ width: `${pct(c.periodUses, maxUses)}%` }}
                    />
                  </div>
                  <span className="w-24 shrink-0 text-right text-xs text-gray-400">
                    {c.usedCount} / {c.maxUses ?? '∞'} total
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {dormant.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="mb-1 text-sm font-semibold text-amber-800">
            {dormant.length} code{dormant.length > 1 ? 's' : ''} actif
            {dormant.length > 1 ? 's' : ''} jamais utilisé
            {dormant.length > 1 ? 's' : ''}
          </p>
          <p className="mb-2 text-xs text-amber-600">
            Ces codes sont actifs mais n&apos;ont généré aucune commande.
          </p>
          <div className="flex flex-wrap gap-2">
            {dormant.map((c) => (
              <span
                key={c.code}
                className="rounded bg-amber-100 px-2 py-1 font-mono text-xs text-amber-800"
              >
                {c.code}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
