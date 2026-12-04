import Skeleton from '@/components/ui/Skeleton';

export default function BoutiqueLoading() {
  return (
    <div className="min-h-screen">
      <header className="tex-patron border-b border-encre/15 py-14 sm:py-20 text-center px-4">
        <Skeleton className="w-20 h-3 mx-auto mb-6 rounded-full" />
        <Skeleton className="w-52 h-12 mx-auto mb-5" />
        <Skeleton className="w-48 h-4 mx-auto" />
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
        {/* Filtres desktop */}
        <div className="mb-10 sm:mb-12 hidden sm:flex gap-8 border-b border-border pb-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-3 w-16 rounded-full" />
          ))}
        </div>
        {/* Filtres mobile */}
        <div className="flex sm:hidden gap-2 mb-10 overflow-hidden">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-8 w-24 rounded-full flex-shrink-0" />
          ))}
        </div>

        <Skeleton className="h-3 w-32 mb-8 sm:mb-10 rounded-full" />

        {/* Grille produits */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-10">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-3">
              <Skeleton className="aspect-[4/5] w-full" />
              <Skeleton className="h-4 w-3/4 rounded" />
              <Skeleton className="h-3 w-1/3 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
