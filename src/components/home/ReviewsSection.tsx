import StarRating from '@/components/ui/StarRating';
import { ThreadPoint } from '@/components/atelier/Thread';
import { cn } from '@/lib/utils';
import type { Review } from '@/types';

type ReviewsSectionProps = { reviews?: Review[] };

const tilts = [
  '-rotate-[1.4deg]',
  'rotate-[1deg] lg:mt-12',
  '-rotate-[0.5deg] lg:mt-4',
];

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
  const displayReviews = reviews?.slice(0, 3) ?? [];
  if (displayReviews.length === 0) return null;

  const avgRating = Number(
    (reviews!.reduce((acc, r) => acc + r.rating, 0) / reviews!.length).toFixed(
      1
    )
  );

  return (
    <section className="relative py-20 sm:py-28 tex-lin">
      <ThreadPoint x={0.025} className="absolute top-0" />
      <div className="max-w-[76rem] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] text-fil">
            Mots reçus à l’atelier
          </h2>
          <div className="flex items-center gap-3 text-text-muted">
            <StarRating rating={Math.round(avgRating)} />
            <span>
              <span className="font-semibold text-fil tabular-nums">
                {avgRating.toLocaleString('fr-FR')}
              </span>{' '}
              sur 5, {reviews!.length} avis
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {displayReviews.map((review, i) => (
            <figure
              key={review.id}
              className={cn(
                'stitched relative bg-[#fbf7ee] p-8 pt-10 shadow-[0_14px_30px_-18px_rgb(51_36_27/0.5)]',
                tilts[i % tilts.length]
              )}
              style={
                { '--stitch': 'rgb(44 63 143 / .35)' } as React.CSSProperties
              }
            >
              {/* Ruban adhésif */}
              <span
                aria-hidden
                className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[-3deg] bg-peche/55"
              />
              <StarRating rating={review.rating} />
              <blockquote className="mt-4 text-[17px] leading-relaxed text-fil">
                « {review.comment} »
              </blockquote>
              <figcaption className="mt-5 font-hand text-encre text-[26px]">
                {review.user?.name || 'Une cliente'}
                {review.product?.name && (
                  <span className="block font-sans text-sm text-text-muted mt-1">
                    à propos de : {review.product.name}
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <ThreadPoint x={0.975} className="absolute bottom-0" />
    </section>
  );
}
