'use client';

import { useDemoWrite } from '@/lib/stores/demoStore';
import type { AdminReview } from '@/content/admin';

function Stars({ rating }: { rating: number }) {
  return (
    <span>
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          className={s <= rating ? 'text-amber-400' : 'text-gray-200'}
        >
          ★
        </span>
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: AdminReview }) {
  const refuse = useDemoWrite((s) => s.refuse);
  const who = review.user?.name ?? review.user?.email ?? 'Anonyme';

  return (
    <div
      className={`rounded-xl border bg-white p-5 ${review.approved ? 'border-gray-200' : 'border-amber-200'}`}
    >
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <Stars rating={review.rating} />
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                review.approved
                  ? 'bg-green-50 text-green-600'
                  : 'bg-amber-50 text-amber-600'
              }`}
            >
              {review.approved ? 'Publié' : 'En attente'}
            </span>
          </div>
          <p className="text-xs text-gray-400">
            {who}
            {review.product && (
              <>
                {' · '}
                <span className="text-gray-600">{review.product.name}</span>
              </>
            )}
            {' · '}
            {new Date(review.createdAt).toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>

        <div className="flex gap-2">
          {!review.approved ? (
            <button
              onClick={() => refuse(`Approuver l’avis de ${who}`)}
              className="rounded-lg bg-green-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-green-700"
            >
              Approuver
            </button>
          ) : (
            <button
              onClick={() => refuse(`Dépublier l’avis de ${who}`)}
              className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-200"
            >
              Dépublier
            </button>
          )}
          <button
            onClick={() => refuse(`Supprimer l’avis de ${who}`)}
            className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-100"
          >
            Supprimer
          </button>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-gray-700">
        &ldquo;{review.comment}&rdquo;
      </p>
    </div>
  );
}

export default function AvisClient({
  reviews,
  filter,
}: {
  reviews: AdminReview[];
  filter: string;
}) {
  const filtered =
    filter === 'pending'
      ? reviews.filter((r) => !r.approved)
      : filter === 'approved'
        ? reviews.filter((r) => r.approved)
        : reviews;

  if (filtered.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-16 text-center">
        <p className="mb-3 text-3xl">⭐</p>
        <p className="font-medium text-gray-600">Aucun avis ici</p>
        <p className="mt-1 text-sm text-gray-400">
          {filter === 'pending'
            ? 'Tous les avis sont modérés.'
            : 'Aucun avis pour ce filtre.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {filtered.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}
