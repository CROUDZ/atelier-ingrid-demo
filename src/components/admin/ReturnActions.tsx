'use client';

import { useState } from 'react';
import { formatPrice } from '@/lib/utils';
import { useDemoWrite } from '@/lib/stores/demoStore';

const CARRIERS = [
  { value: 'colissimo', label: 'Colissimo' },
  { value: 'mondial_relay', label: 'Mondial Relay' },
  { value: 'chronopost', label: 'Chronopost' },
] as const;

export type ReturnActionsProps = {
  status: string;
  adminNote: string | null;
  orderTotal: number;
  returnLabelUrl: string | null;
  returnTrackingNumber: string | null;
  returnCarrier: string | null;
  refundId: string | null;
};

export default function ReturnActions({
  status,
  adminNote: initialNote,
  orderTotal,
  returnLabelUrl: initialLabelUrl,
  returnTrackingNumber: initialTracking,
  returnCarrier: initialCarrier,
  refundId,
}: ReturnActionsProps) {
  const refuse = useDemoWrite((s) => s.refuse);
  const [note, setNote] = useState(initialNote ?? '');
  const [carrier, setCarrier] = useState(initialCarrier ?? '');
  const [tracking, setTracking] = useState(initialTracking ?? '');
  const [labelUrl, setLabelUrl] = useState(initialLabelUrl ?? '');

  return (
    <div className="space-y-4">
      {/* Note admin - toujours visible */}
      <div>
        <label className="mb-1 block text-xs text-gray-400">
          Note admin (visible dans l’email)
        </label>
        <div className="flex gap-2">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            placeholder="Explication, motif de refus, instructions particulières…"
            className="flex-1 resize-none rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
          />
          <button
            onClick={() => refuse('Enregistrer la note')}
            className="self-start rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-500 transition-all hover:border-gray-400 hover:text-gray-700"
          >
            Enregistrer
          </button>
        </div>
      </div>

      {status === 'PENDING' && (
        <div className="flex gap-2">
          <button
            onClick={() => refuse('Accepter ce retour')}
            className="rounded-lg border border-blue-300 bg-blue-50 px-4 py-2 text-xs font-medium text-blue-700 transition-all hover:bg-blue-100"
          >
            ✓ Accepter le retour
          </button>
          <button
            onClick={() => refuse('Refuser ce retour')}
            className="rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-xs font-medium text-red-700 transition-all hover:bg-red-100"
          >
            ✕ Refuser le retour
          </button>
        </div>
      )}

      {status === 'APPROVED' && (
        <div className="space-y-2 rounded-lg border border-blue-100 bg-blue-50 p-3">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Créez l’étiquette sur Boxtal, puis renseignez les informations
            ci-dessous :
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-xs text-gray-500">
                Transporteur
              </label>
              <select
                value={carrier}
                onChange={(e) => setCarrier(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-300"
              >
                <option value="">- Sélectionner -</option>
                {CARRIERS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-gray-500">
                N° de suivi retour
              </label>
              <input
                type="text"
                value={tracking}
                onChange={(e) => setTracking(e.target.value)}
                placeholder="Ex : 1A2B3C4D5E"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs text-gray-500">
              URL étiquette Boxtal
            </label>
            <input
              type="url"
              value={labelUrl}
              onChange={(e) => setLabelUrl(e.target.value)}
              placeholder="https://www.boxtal.com/..."
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
            />
          </div>
          <button
            onClick={() => refuse('Enregistrer l’étiquette et notifier')}
            className="rounded-lg border border-purple-300 bg-purple-50 px-4 py-2 text-xs font-medium text-purple-700 transition-all hover:bg-purple-100"
          >
            Enregistrer étiquette et notifier le client →
          </button>
        </div>
      )}

      {status === 'LABEL_SENT' && (
        <button
          onClick={() => refuse('Marquer le colis comme reçu')}
          className="rounded-lg border border-orange-300 bg-orange-50 px-4 py-2 text-xs font-medium text-orange-700 transition-all hover:bg-orange-100"
        >
          📦 Marquer colis reçu
        </button>
      )}

      {status === 'RECEIVED' && (
        <button
          onClick={() => refuse(`Rembourser ${formatPrice(orderTotal)}`)}
          className="rounded-lg border border-green-300 bg-green-50 px-4 py-2 text-xs font-medium text-green-700 transition-all hover:bg-green-100"
        >
          💳 Rembourser {formatPrice(orderTotal)} au client
        </button>
      )}

      {status === 'REFUNDED' && (
        <div className="flex items-center gap-2 text-sm text-green-700">
          <span>✓ Remboursement effectué</span>
          {refundId && (
            <span className="font-mono text-xs text-gray-400">{refundId}</span>
          )}
        </div>
      )}

      {status === 'REJECTED' && (
        <p className="text-xs italic text-gray-400">
          Retour refusé - aucune action disponible.
        </p>
      )}
    </div>
  );
}
