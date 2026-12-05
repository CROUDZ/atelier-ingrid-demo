'use client';

import { useMemo, useState } from 'react';
import {
  HiOutlineMail,
  HiOutlineChatAlt2,
  HiOutlineTrash,
  HiOutlineSearch,
  HiOutlineX,
} from 'react-icons/hi';
import { formatDate, REQUEST_STATUS_LABELS } from '@/lib/utils';
import { siteName } from '@/lib/config';
import { useDemoWrite } from '@/lib/stores/demoStore';
import UpdateRequestStatus from '@/components/admin/UpdateRequestStatus';
import MessageThread from '@/components/messaging/MessageThread';
import type { CustomRequest } from '@/types';

const STATUS_COLORS: Record<string, string> = {
  NEW: 'bg-blue-50 text-blue-700 border-blue-200',
  REVIEWING: 'bg-amber-50 text-amber-700 border-amber-200',
  ACCEPTED: 'bg-green-50 text-green-700 border-green-200',
  DECLINED: 'bg-red-50 text-red-700 border-red-200',
  COMPLETED: 'bg-gray-100 text-gray-600 border-gray-200',
};

const FILTERS = [
  { value: 'ALL', label: 'Toutes' },
  { value: 'NEW', label: 'Nouvelles' },
  { value: 'REVIEWING', label: 'En examen' },
  { value: 'ACCEPTED', label: 'Acceptées' },
  { value: 'DECLINED', label: 'Refusées' },
  { value: 'COMPLETED', label: 'Terminées' },
];

export default function DemandesClient({
  requests,
}: {
  requests: CustomRequest[];
}) {
  const refuse = useDemoWrite((s) => s.refuse);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // La recherche et les filtres fonctionnent : ils ne touchent pas à la base.
  const filtered = useMemo(() => {
    return requests.filter((r) => {
      const matchStatus = statusFilter === 'ALL' || r.status === statusFilter;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [requests, search, statusFilter]);

  const newCount = requests.filter((r) => r.status === 'NEW').length;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Demandes &amp; messagerie
        </h1>
        <p className="mt-1 text-gray-500">
          {requests.length} demande{requests.length > 1 ? 's' : ''} au total
          {newCount > 0 && (
            <span className="ml-2 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
              {newCount} nouvelle{newCount > 1 ? 's' : ''}
            </span>
          )}
        </p>
      </div>

      <div className="mb-6 space-y-3 rounded-xl border border-gray-200 bg-white p-4">
        <div className="relative">
          <HiOutlineSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom, email, message…"
            className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-9 text-sm text-gray-700 transition-colors placeholder:text-gray-400 focus:border-gray-400 focus:outline-none focus:ring-2 focus:ring-charcoal/15"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              aria-label="Effacer la recherche"
            >
              <HiOutlineX className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => {
            const count =
              f.value === 'ALL'
                ? requests.length
                : requests.filter((r) => r.status === f.value).length;
            return (
              <button
                key={f.value}
                onClick={() => setStatusFilter(f.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  statusFilter === f.value
                    ? 'bg-charcoal text-white'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {f.label}
                <span
                  className={`ml-1.5 ${statusFilter === f.value ? 'opacity-70' : 'opacity-60'}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-16 text-center">
          <HiOutlineMail className="mx-auto mb-4 h-14 w-14 text-gray-300" />
          <p className="text-gray-400">Aucun résultat pour cette recherche.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filtered.map((req) => (
            <div
              key={req.id}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 px-6 py-5">
                <div>
                  <p className="mb-1 font-semibold text-gray-900">{req.name}</p>
                  <p className="text-sm text-gray-400">
                    {formatDate(req.createdAt)}
                  </p>
                  <a
                    href={`mailto:${req.email}`}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    {req.email}
                  </a>
                  {req.phone && (
                    <p className="text-sm text-gray-500">{req.phone}</p>
                  )}
                </div>
                <div className="flex flex-shrink-0 items-center gap-2">
                  <span
                    className={`rounded border px-3 py-1.5 text-xs font-medium ${STATUS_COLORS[req.status]}`}
                  >
                    {REQUEST_STATUS_LABELS[req.status]}
                  </span>
                  <button
                    onClick={() =>
                      refuse(`Supprimer la demande de ${req.name}`)
                    }
                    className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
                    title="Supprimer cette demande"
                  >
                    <HiOutlineTrash className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid gap-6 px-6 py-5 lg:grid-cols-2">
                <div className="space-y-5">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Description
                    </p>
                    <p className="text-sm leading-relaxed text-gray-600">
                      {req.description}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Changer le statut
                    </p>
                    <UpdateRequestStatus currentStatus={req.status} />
                  </div>

                  <a
                    href={`mailto:${req.email}?subject=Votre message - ${siteName}&body=Bonjour ${req.name},%0A%0A`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline"
                  >
                    <HiOutlineMail className="h-4 w-4" /> Répondre par email
                  </a>
                </div>

                <div>
                  <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    <HiOutlineChatAlt2 className="h-3.5 w-3.5" />
                    Conversation
                    {req.messages.length > 0 && (
                      <span className="ml-1 font-normal normal-case text-gray-500">
                        ({req.messages.length} message
                        {req.messages.length > 1 ? 's' : ''})
                      </span>
                    )}
                  </p>
                  <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4">
                    <MessageThread isAdmin initialMessages={req.messages} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
