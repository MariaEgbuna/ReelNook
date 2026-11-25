import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About · ReelNook",
  description: "What ReelNook is, and where its movie data comes from.",
};

const h2 = "mt-6 text-xl font-bold sm:mt-8 sm:text-2xl";
const p = "mt-2 text-sm text-soft sm:text-base";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl p-4 sm:p-6">
      <h1 className="text-3xl font-bold sm:text-5xl">About ReelNook</h1>

      <p className={`${p} mt-3`}>
        ReelNook helps you decide what to watch tonight. Browse what is
        trending, read about a film, watch its trailer, meet the cast, and keep
        a watchlist of what to see next.
      </p>

      <h2 className={h2}>Can&apos;t decide?</h2>
      <p className={p}>
        Use{" "}
        <a href="/random" className="text-accent hover:underline">
          Random pick
        </a>{" "}
        and let ReelNook choose. With an account, you can also pick at random
        from your own watchlist.
      </p>

      <h2 className={h2}>Your watchlist</h2>
      <p className={p}>
        Save a movie as &quot;want to watch&quot; and mark it as watched when
        you are done.{" "}
        <Link href="/sign-up" className="text-accent hover:underline">
          Create an account
        </Link>{" "}
        to keep your list across devices.
      </p>

      <h2 className={h2}>Data and credits</h2>
      <p className={p}>
        Movie data and images come from{" "}
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline"
        >
          The Movie Database (TMDB)
        </a>
        . This product uses the TMDB API but is not endorsed or certified by
        TMDB.
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/tmdb-logo.svg" alt="TMDB" className="mt-4 h-4 w-auto" />
    </main>
  );
}