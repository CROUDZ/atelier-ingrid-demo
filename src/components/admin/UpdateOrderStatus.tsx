'use client';

import { ORDER_STATUS_LABELS } from '@/lib/utils';
import { useDemoWrite } from '@/lib/stores/demoStore';

const STATUSES = [
  'PENDING',
  'PROCESSING',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
] as const;

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'border-amber-300 bg-amber-50 text-amber-800',
  PROCESSING: 'border-blue-300 bg-blue-50 text-blue-800',
  SHIPPED: 'border-purple-300 bg-purple-50 text-purple-800',
  DELIVERED: 'border-green-300 bg-green-50 text-green-800',
  CANCELLED: 'border-red-300 bg-red-50 text-red-800',
};

type Props = { currentStatus: string };

export default function UpdateOrderStatus({ currentStatus }: Props) {
  const refuse = useDemoWrite((s) => s.refuse);

  return (
    <div className="flex flex-wrap gap-2">
      {STATUSES.map((s) => (
        <button
          key={s}
          onClick={() =>
            refuse(`Passer la commande à « ${ORDER_STATUS_LABELS[s]} »`)
          }
          disabled={s === currentStatus}
          className={`rounded border px-3 py-1.5 text-xs font-medium transition-all ${
            s === currentStatus
              ? `${STATUS_COLORS[s]} cursor-default ring-2 ring-current ring-offset-1`
              : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-gray-400 hover:text-gray-700'
          }`}
        >
          {ORDER_STATUS_LABELS[s]}
        </button>
      ))}
    </div>
  );
}
