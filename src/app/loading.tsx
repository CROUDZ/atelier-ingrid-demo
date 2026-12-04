export default function Loading() {
  return (
    <div className="min-h-screen bg-linen flex items-center justify-center">
      <div className="flex flex-col items-center gap-5">
        <div className="w-10 h-10 rounded-full border-[1.5px] border-sand border-t-charcoal animate-spin" />
        <p className="text-[10px] text-text-light tracking-[0.3em] uppercase">
          Chargement
        </p>
      </div>
    </div>
  );
}
