export default function SearchBar({
  defaultValue = "",
  className = "mb-6",
}: {
  defaultValue?: string;
  className?: string;
}) {
  return (
    <form action="/search" className={`flex gap-2 ${className}`}>
      <input
        type="text"
        name="q"
        defaultValue={defaultValue}
        placeholder="Search for a movie..."
        aria-label="Search for a movie"
        className="h-12 w-full rounded-xl border border-line bg-surface/80 px-4 text-foreground outline-none backdrop-blur-sm placeholder:text-muted focus:border-accent"
      />
      <button
        type="submit"
        className="h-12 shrink-0 rounded-xl bg-accent px-5 font-semibold text-accent-fg hover:opacity-90"
      >
        Search
      </button>
    </form>
  );
}