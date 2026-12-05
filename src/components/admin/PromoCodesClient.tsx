'use client';

import Link from 'next/link';
import {
  HiOutlineTicket,
  HiOutlinePencil,
  HiOutlineTrash,
} from 'react-icons/hi';
import { useDemoWrite } from '@/lib/stores/demoStore';
import { DEMO_TODAY } from '@/content/admin';
import type { PromoCode } from '@/types';

type Props = { codes: PromoCode[] };

function formatValue(code: PromoCode) {
  if (code.type === 'PERCENTAGE') return `-${code.value}%`;
  return `-${code.value.toFixed(2)} €`;
}

function statusLabel(code: PromoCode) {
  if (!code.active)
    return { label: 'Désactivé', cls: 'bg-gray-100 text-gray-500' };
  if (code.expiresAt && code.expiresAt < DEMO_TODAY)
    return { label: 'Expiré', cls: 'bg-red-100 text-red-600' };
  if (code.maxUses !== null && code.usedCount >= code.maxUses)
    return { label: 'Épuisé', cls: 'bg-orange-100 text-orange-600' };
  return { label: 'Actif', cls: 'bg-green-100 text-green-700' };
}

export default function PromoCodesClient({ codes }: Props) {
  const refuse = useDemoWrite((s) => s.refuse);

  if (codes.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-16 text-center">
        <HiOutlineTicket className="mx-auto mb-4 h-14 w-14 text-gray-300" />
        <p className="mb-6 text-gray-400">Aucun code promo créé.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                Code
              </th>
              <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 sm:table-cell">
                Réduction
              </th>
              <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 md:table-cell">
                Utilisations
              </th>
              <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 lg:table-cell">
                Expiration
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                État
              </th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {codes.map((code) => {
              const status = statusLabel(code);
              return (
                <tr
                  key={code.id}
                  className="transition-colors hover:bg-gray-50"
                >
                  <td className="px-6 py-4">
                    <p className="font-mono text-sm font-semibold tracking-wider text-gray-900">
                      {code.code}
                    </p>
                    {code.description && (
                      <p className="mt-0.5 max-w-[180px] truncate text-xs text-gray-400">
                        {code.description}
                      </p>
                    )}
                  </td>
                  <td className="hidden px-4 py-4 sm:table-cell">
                    <span className="text-sm font-semibold text-charcoal">
                      {formatValue(code)}
                    </span>
                    {code.minOrderAmount !== null && (
                      <p className="mt-0.5 text-xs text-gray-400">
                        min. {code.minOrderAmount.toFixed(2)} €
                      </p>
                    )}
                  </td>
                  <td className="hidden px-4 py-4 md:table-cell">
                    <span className="text-sm text-gray-600">
                      {code.usedCount}
                      {code.maxUses !== null ? ` / ${code.maxUses}` : ''}
                    </span>
                  </td>
                  <td className="hidden px-4 py-4 lg:table-cell">
                    <span className="text-sm text-gray-500">
                      {code.expiresAt
                        ? code.expiresAt.toLocaleDateString('fr-FR')
                        : '-'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button
                      onClick={() =>
                        refuse(
                          code.active
                            ? `Désactiver le code ${code.code}`
                            : `Activer le code ${code.code}`
                        )
                      }
                      className={`cursor-pointer rounded-full px-2 py-1 text-xs font-medium transition-opacity hover:opacity-70 ${status.cls}`}
                      title={
                        code.active
                          ? 'Cliquer pour désactiver'
                          : 'Cliquer pour activer'
                      }
                    >
                      {status.label}
                    </button>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/promotions/${code.id}`}
                        className="p-1.5 text-gray-400 transition-colors hover:text-blue-600"
                        title="Modifier"
                      >
                        <HiOutlinePencil className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => refuse(`Supprimer le code ${code.code}`)}
                        className="p-1.5 text-gray-400 transition-colors hover:text-red-600"
                        title="Supprimer"
                      >
                        <HiOutlineTrash className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
