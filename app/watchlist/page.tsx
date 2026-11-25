import Link from "next/link";
import { redirect } from "next/navigation";
import MovieGrid from "@/components/MovieGrid";
import { getSession } from "@/lib/session";
import { getWatchlist } from "@/lib/watchlist-queries";
import type { WatchStatus } from "@/lib/watch-status";

const tabBase = "rounded-lg px-3 py-1.5 text-sm font-semibold sm:px-4 sm:py-2";
const tabActive = "bg-accent text-accent-fg";
const tabIdle = "border border-line text-soft hover:text-foreground";

export default async function WatchlistPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/sign-in");

  const { tab } = await searchParams;
  const status: WatchStatus = tab === "watched" ? "watched" : "to_watch";
  const movies = await getWatchlist(session.user.id, status);

  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold sm:text-4xl">My Watchlist</h1>
        {status === "to_watch" && movies.length > 0 && (
          <a
            href="/random?from=watchlist"
            className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-soft hover:text-foreground sm:px-4 sm:py-2"
          >
            🎲 Pick one for me
          </a>
        )}
      </div>

      <nav aria-label="Watchlist tabs" className="mb-6 flex gap-2">
        <Link
          href="/watchlist"
          aria-current={status === "to_watch" ? "page" : undefined}
          className={`${tabBase} ${status === "to_watch" ? tabActive : tabIdle}`}
        >
          To watch
        </Link>
        <Link
          href="/watchlist?tab=watched"
          aria-current={status === "watched" ? "page" : undefined}
          className={`${tabBase} ${status === "watched" ? tabActive : tabIdle}`}
        >
          Watched
        </Link>
      </nav>

      {movies.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line bg-surface px-4 py-10 text-center sm:py-14">
          {status === "to_watch" ? (
            <>
              <p className="text-lg font-semibold">Nothing to watch yet</p>
              <p className="mt-1 text-sm text-muted">
                Save movies from their page and they will show up here.
              </p>
              <Link
                href="/"
                className="mt-4 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-fg hover:opacity-90"
              >
                Browse trending movies
              </Link>
            </>
          ) : (
            <>
              <p className="text-lg font-semibold">No watched movies yet</p>
              <p className="mt-1 text-sm text-muted">
                Open a movie and press &quot;Mark as watched&quot; to keep track
                of it here.
              </p>
            </>
          )}
        </div>
      ) : (
        <MovieGrid movies={movies} />
      )}
    </main>
  );
}