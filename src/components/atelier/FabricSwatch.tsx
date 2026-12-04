import { cn } from '@/lib/utils';
import { Flower, Leaf } from './Illustrations';

/**
 * Échantillon de tissu illustré, affiché quand une création n'a pas encore
 * de photo. Le motif est choisi à partir du nom pour rester stable.
 */
const patterns = [
  // Vichy pêche
  {
    bg: '#f6e3d6',
    image:
      'repeating-linear-gradient(0deg, rgb(229 158 120 / .45) 0 14px, transparent 14px 28px), repeating-linear-gradient(90deg, rgb(229 158 120 / .45) 0 14px, transparent 14px 28px)',
    flowers: false,
  },
  // Lin sauge à fleurs
  {
    bg: '#dfe4d3',
    image:
      'repeating-linear-gradient(0deg, rgb(51 36 27 / .05) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgb(51 36 27 / .06) 0 1px, transparent 1px 4px)',
    flowers: true,
  },
  // Rayure tennis encre
  {
    bg: '#eef0f6',
    image:
      'repeating-linear-gradient(90deg, rgb(44 63 143 / .55) 0 3px, transparent 3px 22px)',
    flowers: false,
  },
  // Pois crème sur kraft
  {
    bg: '#d8c19c',
    image: 'radial-gradient(circle, #f5efe3 3px, transparent 3.5px)',
    size: '22px 22px',
    flowers: false,
  },
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export default function FabricSwatch({
  seed,
  className,
}: {
  seed: string;
  className?: string;
}) {
  const p = patterns[hash(seed) % patterns.length];
  return (
    <div
      aria-hidden
      className={cn('absolute inset-0 overflow-hidden', className)}
      style={{
        backgroundColor: p.bg,
        backgroundImage: p.image,
        backgroundSize: p.size,
      }}
    >
      {p.flowers && (
        <>
          <Flower className="absolute left-[18%] top-[20%] w-10" />
          <Leaf className="absolute left-[30%] top-[30%] w-4 rotate-45" />
          <Flower
            className="absolute right-[20%] top-[46%] w-8"
            petal="#f5efe3"
            heart="#e59e78"
          />
          <Flower className="absolute bottom-[14%] left-[40%] w-12" />
          <Leaf className="absolute bottom-[22%] left-[56%] w-4 -rotate-30" />
        </>
      )}
    </div>
  );
}
