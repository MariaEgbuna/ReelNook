export default function RatingRing({
  value,
  size = 40,
}: {
  value: number; // TMDB scores run from 0 to 10
  size?: number;
}) {
  const hasScore = value > 0;
  const percent = Math.round(value * 10);

  // A circle's outline length is 2 * pi * radius.
  // We draw a dashed line that long, then slide it so only part is visible.
  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percent / 100);

  return (
    <span
      role="img"
      aria-label={hasScore ? `Rated ${value.toFixed(1)} out of 10` : "Not rated yet"}
      className="relative inline-flex items-center justify-center rounded-full bg-background/85 backdrop-blur-sm"
      style={{ width: size, height: size }}
    >
      {/* -rotate-90 makes the arc start at the top instead of the right */}
      <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full -rotate-90">
        <circle
          cx="20"
          cy="20"
          r={radius}
          fill="none"
          stroke="var(--line)"
          strokeWidth="3"
        />
        {hasScore && (
          <circle
            cx="20"
            cy="20"
            r={radius}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        )}
      </svg>
      <span className="relative text-xs font-bold text-foreground">
        {hasScore ? percent : "NR"}
      </span>
    </span>
  );
}