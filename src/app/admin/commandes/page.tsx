import {
  formatDate,
  formatPrice,
  ORDER_STATUS_COLORS,
  ORDER_STATUS_LABELS,
} from '@/lib/utils';
import { orders } from '@/content/admin';
import UpdateOrderStatus from '@/components/admin/UpdateOrderStatus';
import ShippingPanel from '@/components/admin/ShippingPanel';

export const metadata = { title: 'Commandes' };

export default function AdminCommandesPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Commandes</h1>
        <p className="mt-1 text-gray-500">
          {orders.length} commande{orders.length > 1 ? 's' : ''} au total
        </p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="rounded-xl border border-gray-200 bg-white p-6"
          >
            {/* En-tête */}
            <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-gray-900">
                  {order.firstName} {order.lastName}
                </p>
                <p className="text-sm text-gray-400">
                  {formatDate(order.createdAt)} · #
                  {order.id.slice(-8).toUpperCase()}
                </p>
                {(order.guestEmail || order.phone) && (
                  <p className="mt-1 text-sm text-gray-500">
                    {order.guestEmail} {order.phone && `· ${order.phone}`}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-4">
                <span className="font-semibold text-gray-900">
                  {formatPrice(order.total)}
                </span>
                <span
                  className={`rounded border px-3 py-1.5 text-xs font-medium ${ORDER_STATUS_COLORS[order.status]}`}
                >
                  {ORDER_STATUS_LABELS[order.status]}
                </span>
              </div>
            </div>

            {/* Articles */}
            <div className="border-t border-gray-50 pt-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Articles commandés
              </p>
              <ul className="space-y-1.5">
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
                {order.promoCode && (
                  <li className="flex justify-between text-sm text-amber-700">
                    <span>Code promo {order.promoCode}</span>
                    <span>−{formatPrice(order.discountAmount ?? 0)}</span>
                  </li>
                )}
              </ul>
            </div>

            {/* Adresse */}
            <div className="mt-4 border-t border-gray-50 pt-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Adresse de livraison
              </p>
              <p className="text-sm text-gray-600">
                {order.address}, {order.postalCode} {order.city}
              </p>
            </div>

            {/* Note client */}
            {order.notes && (
              <div className="mt-4 border-t border-gray-50 pt-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Note du client
                </p>
                <p className="text-sm italic text-gray-600">
                  &laquo;&nbsp;{order.notes}&nbsp;&raquo;
                </p>
              </div>
            )}

            {/* Changer le statut */}
            <div className="mt-4 border-t border-gray-50 pt-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Changer le statut
              </p>
              <UpdateOrderStatus currentStatus={order.status} />
            </div>

            <ShippingPanel
              currentStatus={order.status}
              trackingNumber={order.trackingNumber}
              carrier={order.carrier}
              labelUrl={order.labelUrl}
              parcelPoint={order.parcelPoint}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
