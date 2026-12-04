import { cn } from '@/lib/utils';
import { HiStar } from 'react-icons/hi';

type StarRatingProps = {
  rating: number;
  max?: number;
  size?: 'sm' | 'md';
  className?: string;
};

export default function StarRating({
  rating,
  max = 5,
  size = 'md',
  className,
}: StarRatingProps) {
  return (
    <div
      className={cn('flex items-center gap-0.5', className)}
      role="img"
      aria-label={`${rating} sur ${max}`}
    >
      {Array.from({ length: max }).map((_, i) => (
        <HiStar
          key={i}
          className={cn(
            size === 'sm' ? 'w-3.5 h-3.5' : 'w-5 h-5',
            i < rating ? 'text-peche' : 'text-border-dark'
          )}
        />
      ))}
    </div>
  );
}
