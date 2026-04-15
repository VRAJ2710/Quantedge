export function Loading({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-text-secondary" role="status" aria-live="polite">
      <span className="h-2 w-2 animate-pulse rounded-full bg-info" />
      {label}
    </div>
  );
}
