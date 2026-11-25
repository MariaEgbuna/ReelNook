import Image from "next/image";
import { getTrendingMovies } from "@/lib/tmdb";

async function getBackdrop() {
  try {
    const movies = await getTrendingMovies("day");
    return movies.find((movie) => movie.backdrop_path)?.backdrop_path ?? null;
  } catch {
    // If TMDB is down, people must still be able to sign in
    return null;
  }
}

export default async function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const backdrop = await getBackdrop();

  return (
    <main className="relative isolate flex min-h-[75dvh] items-center justify-center overflow-hidden px-4 py-8 sm:py-12">
      {backdrop && (
        <>
          <Image
            src={`https://image.tmdb.org/t/p/w1280${backdrop}`}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-background/80" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background to-transparent" />
        </>
      )}

      <div className="w-full max-w-sm rounded-2xl border border-line bg-surface/85 p-5 backdrop-blur-md sm:p-8">
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="mt-1 mb-5 text-sm text-soft">{subtitle}</p>
        {children}
      </div>
    </main>
  );
}