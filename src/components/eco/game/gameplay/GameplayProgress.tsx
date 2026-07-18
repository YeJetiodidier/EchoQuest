/**
 * Generic "X/Y collected" indicator. Markup/classes intentionally mirror
 * the world-detail progress bar already used in WorldMap.tsx
 * (h-2 rounded-full bg-muted + bg-leaf fill) — no new visual pattern.
 */
export function GameplayProgress({ collected, total }: { collected: number; total: number }) {
  const pct = total === 0 ? 0 : Math.round((collected / total) * 100);

  return (
    <div>
      <div className="flex items-center justify-between font-display text-sm font-semibold text-foreground">
        <span>
          {collected}/{total} collected
        </span>
        <span className="text-muted-foreground">{pct}%</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-leaf transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
