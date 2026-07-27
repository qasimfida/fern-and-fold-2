export default function Loader({ label = 'Loading the collection…' }) {
  return (
    <div className="flex flex-col items-center gap-3.5 py-20 text-ink-soft text-[13px]" role="status" aria-live="polite">
      <span className="relative w-[120px] h-0.5 bg-line overflow-hidden">
        <span className="absolute top-0 -left-[40%] w-[40%] h-full bg-clay animate-thread-run" />
      </span>
      <p className="m-0">{label}</p>
    </div>
  );
}
