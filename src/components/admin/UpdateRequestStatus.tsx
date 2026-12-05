'use client';

import { REQUEST_STATUS_LABELS } from '@/lib/utils';
import { useDemoWrite } from '@/lib/stores/demoStore';

const STATUSES = [
  'NEW',
  'REVIEWING',
  'ACCEPTED',
  'DECLINED',
  'COMPLETED',
] as const;

type Props = { currentStatus: string };

export default function UpdateRequestStatus({ currentStatus }: Props) {
  const refuse = useDemoWrite((s) => s.refuse);

  return (
    <div className="flex flex-wrap gap-2">
      {STATUSES.map((s) => (
        <button
          key={s}
          onClick={() =>
            refuse(`Passer la demande à « ${REQUEST_STATUS_LABELS[s]} »`)
          }
          className={`rounded border px-3 py-1.5 text-xs font-medium transition-all ${
            s === currentStatus
              ? 'border-charcoal bg-charcoal text-white'
              : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-gray-400 hover:text-gray-700'
          }`}
        >
          {REQUEST_STATUS_LABELS[s]}
        </button>
      ))}
    </div>
  );
}
