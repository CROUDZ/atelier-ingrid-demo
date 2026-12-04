import { cn } from '@/lib/utils';

/**
 * Étiquette tissée, comme celles cousues dans les créations :
 * ruban à trame visible, bords repliés et deux points de couture.
 */
export default function WovenLabel({
  children,
  className,
  tone = 'papier',
}: {
  children: React.ReactNode;
  className?: string;
  tone?: 'papier' | 'encre' | 'peche';
}) {
  const tones = {
    papier: 'bg-[#fbf7ef] text-fil',
    encre: 'bg-encre text-papier',
    peche: 'bg-peche text-fil',
  };
  return (
    <span
      className={cn(
        'relative inline-flex items-center gap-2 px-5 py-1.5 text-[13px] font-medium',
        'shadow-[0_1px_0_rgb(0_0_0/0.08),0_6px_14px_-8px_rgb(51_36_27/0.45)]',
        tones[tone],
        className
      )}
      style={{
        backgroundImage:
          'repeating-linear-gradient(90deg, rgb(0 0 0 / 0.04) 0 1px, transparent 1px 3px)',
      }}
    >
      {/* Points d'arrêt aux deux extrémités */}
      <span
        aria-hidden
        className="absolute left-2 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-current opacity-35"
      />
      <span
        aria-hidden
        className="absolute right-2 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-current opacity-35"
      />
      {children}
    </span>
  );
}
