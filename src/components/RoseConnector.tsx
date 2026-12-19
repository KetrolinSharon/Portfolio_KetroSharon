export function RoseConnector({ label }: { label?: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-6 sm:py-9 select-none"
      aria-hidden="true"
    >
      <div className="rose-thread-segment h-14 sm:h-20" />
      <span className="w-2 h-2 rounded-full bg-pink/70 shadow-[0_0_14px_rgba(242,169,190,0.55)]" />
      {label && (
        <span className="mt-2.5 font-mono text-[11px] tracking-[0.06em] text-pink/60">
          {label}
        </span>
      )}
    </div>
  );
}
