const contributionMatrix = [
  [1, 0, 2, 2, 3, 1, 0, 2, 3, 4, 2, 1],
  [0, 1, 1, 2, 2, 3, 1, 2, 3, 2, 1, 2],
  [1, 2, 2, 3, 2, 1, 0, 1, 2, 3, 3, 2],
  [2, 3, 1, 1, 2, 2, 1, 0, 1, 2, 4, 3],
  [1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 1, 2],
  [0, 1, 2, 2, 3, 2, 1, 1, 2, 3, 2, 1],
  [1, 2, 1, 0, 1, 2, 3, 2, 1, 2, 3, 4]
];

const intensity = [
  "bg-muted",
  "bg-indigo-300/45 dark:bg-indigo-500/35",
  "bg-indigo-400/60 dark:bg-indigo-500/55",
  "bg-sky-400/75 dark:bg-sky-400/70",
  "bg-violet-500/80 dark:bg-violet-500/80"
];

export function ContributionGraph() {
  return (
    <div className="glass-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">GitHub Rhythm</h3>
        <p className="text-xs text-muted-foreground">Last 12 weeks</p>
      </div>
      <div className="space-y-1">
        {contributionMatrix.map((row, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-12 gap-1">
            {row.map((cell, columnIndex) => (
              <div key={`${rowIndex}-${columnIndex}`} className={`h-3 rounded-[3px] ${intensity[cell]}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}


