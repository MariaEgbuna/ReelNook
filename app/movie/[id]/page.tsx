import { getSession } from "@/lib/session";
import { getWatchStatus } from "@/lib/watchlist-queries";
import { notFound } from "next/navigation";
import WatchlistButton from "@/components/WatchlistButton";
import RatingRing from "@/components/RatingRing";
import Image from "next/image";
import Link from "next/link";
import { getMovieDetails } from "@/lib/tmdb";

export default async function MoviePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const movie = await getMovieDetails(id);
  if (!movie) notFound();
  const session = await getSession();
  const initialStatus = session
    ? await getWatchStatus(session.user.id, movie.id)
    : null;

  const year = movie.release_date?.slice(0, 4);
  const trailer = movie.videos.results.find(
    (v) => v.site === "YouTube" && v.type === "Trailer"
  );
  const cast = movie.credits.cast.slice(0, 8);

  return (
    <main>
      <section className="relative isolate overflow-hidden border-b border-line">
        {movie.backdrop_path && (
          <>
            <Image
              src={`https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`}
              alt=""
              fill
              priority
              sizes="100vw"
              className="-z-20 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/85 to-background/50" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/80 to-transparent" />
          </>
        )}

        <div className="mx-auto max-w-5xl p-6 pb-10">
          <Link
            href="/"
            className="mb-6 inline-block text-soft hover:text-foreground"
          >
            ← Back
          </Link>

          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            <div className="relative mx-auto aspect-[2/3] w-56 shrink-0 overflow-hidden rounded-xl bg-surface-2 shadow-2xl shadow-black/60 md:mx-0 md:w-72">
              {movie.poster_path && (
                <Image
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  fill
                  sizes="(min-width: 768px) 288px, 224px"
                  className="object-cover"
                  loading="eager"
                  fetchPriority="high"
                />
              )}
            </div>

            <div>
              <h1 className="text-4xl leading-none font-bold sm:text-6xl">
                {movie.title}
                {year && <span className="text-muted"> ({year})</span>}
              </h1>
              {movie.tagline && (
                <p className="mt-2 italic text-muted">{movie.tagline}</p>
              )}

              <div className="mt-4 flex items-center gap-3 text-soft">
                <RatingRing value={movie.vote_average} size={48} />
                {movie.runtime ? <span>{movie.runtime} min</span> : null}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="rounded-full border border-line bg-surface/70 px-3 py-1 text-sm text-foreground backdrop-blur-sm"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <WatchlistButton
                  movie={{
                    id: movie.id,
                    title: movie.title,
                    poster_path: movie.poster_path,
                    release_date: movie.release_date,
                    vote_average: movie.vote_average,
                  }}
                  signedIn={!!session}
                  initialStatus={initialStatus}
                />
              </div>

              <h2 className="mt-6 text-2xl font-bold">Overview</h2>
              <p className="mt-2 max-w-2xl leading-relaxed text-soft">
                {movie.overview || "No overview available."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl p-6">
        {trailer && (
          <section className="mt-4">
            <h2 className="mb-3 text-2xl font-bold">Trailer</h2>
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title={`${movie.title} trailer`}
              allowFullScreen
              className="aspect-video w-full rounded-xl border border-line"
            />
          </section>
        )}

        {cast.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-3 text-2xl font-bold">Cast</h2>
            <div className="flex snap-x gap-3 overflow-x-auto pb-3">
              {cast.map((person) => (
                <div
                  key={person.id}
                  className="w-28 shrink-0 snap-start overflow-hidden rounded-xl border border-line bg-surface"
                >
                  <div className="relative aspect-[2/3] bg-surface-2">
                    {person.profile_path ? (
                      <Image
                        src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                        alt={person.name}
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-2xl font-bold text-muted">
                        {person.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="p-2">
                    <p className="truncate text-xs font-semibold">
                      {person.name}
                    </p>
                    <p className="truncate text-xs text-muted">
                      {person.character}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}