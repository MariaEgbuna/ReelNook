import Link from "next/link";
import Image from "next/image";
import type { Movie } from "@/lib/tmdb";
import RatingRing from "@/components/RatingRing";

export default function MovieCard({
  movie,
  eager = false,
}: {
  movie: Movie;
  eager?: boolean;
}) {
  const year = movie.release_date?.slice(0, 4);

  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group block overflow-hidden rounded-xl border border-line bg-surface text-foreground transition duration-200 hover:-translate-y-1 hover:border-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-surface-2">
        {movie.poster_path ? (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            fill
            sizes="(min-width: 1024px) 20vw, (min-width: 768px) 25vw, 50vw"
            className="object-cover transition duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            loading={eager ? "eager" : "lazy"}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            No poster
          </div>
        )}
        <div className="absolute bottom-2 left-2">
          <RatingRing value={movie.vote_average} />
        </div>
      </div>
      <div className="p-3">
        <h3 className="truncate font-semibold">{movie.title}</h3>
        {year && <p className="text-sm text-muted">{year}</p>}
      </div>
    </Link>
  );
}