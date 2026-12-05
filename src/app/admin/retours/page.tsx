import { HiOutlineArrowLeft } from 'react-icons/hi';
import {
  formatDate,
  formatPrice,
  PAYMENT_METHOD_LABELS,
  RETURN_STATUS_COLORS,
  RETURN_STATUS_LABELS,
} from '@/lib/utils';
import { getOrder, returnRequests } from '@/content/admin';
import ReturnActions from '@/components/admin/ReturnActions';

export const metadata = { title: 'Retours' };

export default function AdminRetoursPage() {
  const pending = returnRequests.filter((r) => r.status === 'PENDING').length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Retours</h1>
        <p className="mt-1 text-gray-500">
          {returnRequests.length} demande
          {returnRequests.length !== 1 ? 's' : ''} au total
          {pending > 0 && (
            <span className="ml-2 font-medium text-amber-600">
              · {pending} en attente
            </span>
          )}
        </p>
      </div>

      {returnRequests.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-16 text-center">
          <HiOutlineArrowLeft className="mx-auto mb-4 h-12 w-12 rotate-180 text-gray-300" />
          <p className="text-gray-400">
            Aucune demande de retour pour le moment.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {returnRequests.map((ret) => {
            const order = getOrder(ret.orderId);
            if (!order) return null;

            return (
              <div
                key={ret.id}
                className="rounded-xl border border-gray-200 bg-white p-6"
              >
                <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {order.firstName} {order.lastName}
                    </p>
                    <p className="text-sm text-gray-400">
                      {formatDate(ret.createdAt)} · commande #
                      {order.id.slice(-8).toUpperCase()}
                    </p>
                    {order.guestEmail && (
                      <p className="mt-0.5 text-sm text-gray-500">
                        {order.guestEmail}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-900">
                      {formatPrice(order.total)}
                    </span>
                    <span className="text-xs text-gray-400">
                      {PAYMENT_METHOD_LABELS[order.paymentMethod]}
                    </span>
                    <span
                      className={`rounded border px-3 py-1.5 text-xs font-medium ${RETURN_STATUS_COLORS[ret.status]}`}
                    >
                      {RETURN_STATUS_LABELS[ret.status]}
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-50 pt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Articles
                  </p>
                  <ul className="space-y-1">
                    {order.items.map((item) => (
                      <li
                        key={item.id}
                        className="flex justify-between text-sm text-gray-600"
                      >
                        <span>
                          {item.productName} × {item.quantity}
                        </span>
                        <span className="text-gray-400">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 border-t border-gray-50 pt-4">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Raison du retour
                  </p>
                  <p className="text-sm italic text-gray-700">
                    &laquo;&nbsp;{ret.reason}&nbsp;&raquo;
                  </p>
                </div>

                {ret.returnTrackingNumber && (
                  <div className="mt-4 border-t border-gray-50 pt-4">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Étiquette retour
                    </p>
                    <p className="font-mono text-sm text-gray-600">
                      {ret.returnTrackingNumber}
                    </p>
                  </div>
                )}

                <div className="mt-4 border-t border-gray-50 pt-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Actions
                  </p>
                  <ReturnActions
                    status={ret.status}
                    adminNote={ret.adminNote}
                    orderTotal={order.total}
                    returnLabelUrl={ret.returnLabelUrl}
                    returnTrackingNumber={ret.returnTrackingNumber}
                    returnCarrier={ret.returnCarrier}
                    refundId={ret.refundId}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
