import Image from "next/image";
import Link from "next/link";
import MovieGrid from "@/components/MovieGrid";
import RatingRing from "@/components/RatingRing";
import SearchBar from "@/components/SearchBar";
import { getTrendingMovies, type TrendingWindow } from "@/lib/tmdb";

const tabBase = "rounded-lg px-3 py-1.5 text-sm font-semibold";
const tabActive = "bg-accent text-accent-fg";
const tabIdle = "border border-line text-soft hover:text-foreground";

const heroButton =
  "inline-block whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold hover:opacity-90 sm:px-4 sm:py-2 sm:text-base";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const { range } = await searchParams;
  const trendingWindow: TrendingWindow = range === "week" ? "week" : "day";

  const movies = await getTrendingMovies(trendingWindow);

  // The hero shows the first movie that has a wide backdrop picture
  const featured = movies.find((movie) => movie.backdrop_path);
  const gridMovies = featured
    ? movies.filter((movie) => movie.id !== featured.id)
    : movies;
  const featuredYear = featured?.release_date?.slice(0, 4);

  return (
    <main>
      {featured ? (
        <section className="relative isolate overflow-hidden border-b border-line">
          <Image
            src={`https://image.tmdb.org/t/p/w1280${featured.backdrop_path}`}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
          {/* Two fades: one from the bottom, one from the left, so text stays readable */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/70 to-background/30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />

          <div className="mx-auto flex max-w-6xl flex-col justify-end gap-3 px-4 pt-16 pb-5 sm:min-h-[32rem] sm:gap-4 sm:p-6 sm:pb-8">
            <div className="flex items-center gap-3 text-sm text-soft sm:text-base">
              <span className="sm:hidden">
                <RatingRing value={featured.vote_average} size={40} />
              </span>
              <span className="hidden sm:inline-flex">
                <RatingRing value={featured.vote_average} size={48} />
              </span>
              {featuredYear && <span>{featuredYear}</span>}
            </div>

            <h1 className="max-w-3xl text-3xl leading-none font-bold sm:text-5xl lg:text-7xl">
              {featured.title}
            </h1>

            {featured.overview && (
              <p className="line-clamp-2 max-w-xl text-sm text-soft sm:line-clamp-3 sm:text-base">
                {featured.overview}
              </p>
            )}

            <div className="flex flex-wrap gap-2">
              <Link
                href={`/movie/${featured.id}`}
                className={`${heroButton} bg-accent text-accent-fg`}
              >
                View details
              </Link>
              <a
                href="/random"
                className={`${heroButton} border border-line bg-background/60 text-foreground backdrop-blur-sm`}
              >
                🎲 Random pick
              </a>
            </div>

            <SearchBar className="mt-1 max-w-xl sm:mt-2" />
          </div>
        </section>
      ) : (
        <div className="mx-auto flex max-w-6xl flex-col gap-3 p-4 pb-0 sm:p-6 sm:pb-0">
          <SearchBar className="mb-0" />
          <div>
            <a
              href="/random"
              className={`${heroButton} border border-line text-soft hover:text-foreground`}
            >
              🎲 Random pick
            </a>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl p-4 sm:p-6">
        <div className="mb-6 flex flex-wrap items-center gap-3 sm:gap-4">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Trending {trendingWindow === "week" ? "this week" : "today"}
          </h2>
          <nav aria-label="Trending period" className="flex gap-2">
            <Link
              href="/"
              aria-current={trendingWindow === "day" ? "page" : undefined}
              className={`${tabBase} ${
                trendingWindow === "day" ? tabActive : tabIdle
              }`}
            >
              Today
            </Link>
            <Link
              href="/?range=week"
              aria-current={trendingWindow === "week" ? "page" : undefined}
              className={`${tabBase} ${
                trendingWindow === "week" ? tabActive : tabIdle
              }`}
            >
              This week
            </Link>
          </nav>
        </div>

        <MovieGrid movies={gridMovies} />
      </div>
    </main>
  );
}