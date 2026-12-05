'use client';

import { useState } from 'react';
import { useDemoWrite } from '@/lib/stores/demoStore';

const CARRIERS = [
  { value: 'colissimo', label: 'Colissimo' },
  { value: 'mondial_relay', label: 'Mondial Relay' },
  { value: 'chronopost', label: 'Chronopost' },
] as const;

const CARRIER_LABELS: Record<string, string> = {
  colissimo: 'Colissimo',
  mondial_relay: 'Mondial Relay',
  chronopost: 'Chronopost',
};

type Props = {
  currentStatus: string;
  trackingNumber: string | null;
  carrier: string | null;
  labelUrl: string | null;
  parcelPoint: string | null;
};

export default function ShippingPanel({
  currentStatus,
  trackingNumber: initialTracking,
  carrier: initialCarrier,
  labelUrl: initialLabelUrl,
  parcelPoint: initialParcelPoint,
}: Props) {
  const refuse = useDemoWrite((s) => s.refuse);
  const [tracking, setTracking] = useState(initialTracking ?? '');
  const [carrier, setCarrier] = useState(initialCarrier ?? '');
  const [labelUrl, setLabelUrl] = useState(initialLabelUrl ?? '');
  const [parcelPoint, setParcelPoint] = useState(initialParcelPoint ?? '');

  const isAlreadyShipped =
    currentStatus === 'SHIPPED' || currentStatus === 'DELIVERED';

  return (
    <div className="mt-4 border-t border-gray-50 pt-4">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
        Expédition
      </p>

      {isAlreadyShipped && initialTracking && (
        <div className="mb-4 rounded-lg border border-purple-100 bg-purple-50 p-3">
          <p className="mb-0.5 text-xs font-medium text-purple-600">
            {initialCarrier
              ? (CARRIER_LABELS[initialCarrier] ?? initialCarrier)
              : 'Transporteur non renseigné'}
          </p>
          <p className="font-mono text-sm font-semibold tracking-wider text-purple-900">
            {initialTracking}
          </p>
        </div>
      )}

      <div className="space-y-2">
        {parcelPoint && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-700">
              Point relais sélectionné
            </p>
            <p className="mt-1 text-sm text-amber-900">{parcelPoint}</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="mb-1 block text-xs text-gray-400">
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
            <label className="mb-1 block text-xs text-gray-400">
              N° de suivi
            </label>
            <input
              type="text"
              value={tracking}
              onChange={(e) => setTracking(e.target.value)}
              placeholder="Ex : 1A2B3C4D5E"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs text-gray-400">
            Point relais Boxtal (si renseigné)
          </label>
          <input
            type="text"
            value={parcelPoint}
            onChange={(e) => setParcelPoint(e.target.value)}
            placeholder="Nom / adresse du point relais"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-gray-400">
            URL étiquette Boxtal (optionnel)
          </label>
          <input
            type="url"
            value={labelUrl}
            onChange={(e) => setLabelUrl(e.target.value)}
            placeholder="https://www.boxtal.com/..."
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
          />
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={() => refuse('Enregistrer le suivi')}
            className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-600 transition-all hover:border-gray-400 hover:text-gray-800"
          >
            Enregistrer tracking
          </button>

          <button
            onClick={() => refuse('Créer une étiquette Boxtal')}
            className="rounded-lg border border-purple-300 bg-purple-50 px-3 py-2 text-xs font-medium text-purple-700 transition-all hover:bg-purple-100"
          >
            Créer étiquette Boxtal
          </button>

          {!isAlreadyShipped && (
            <button
              onClick={() => refuse('Marquer la commande comme expédiée')}
              className="rounded-lg border border-purple-300 bg-purple-50 px-3 py-2 text-xs font-medium text-purple-700 transition-all hover:bg-purple-100"
            >
              Marquer comme expédiée →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
