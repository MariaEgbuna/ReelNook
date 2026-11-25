import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy · ReelNook",
  description: "What ReelNook stores about you and why.",
};

const h2 = "mt-6 text-xl font-bold sm:mt-8 sm:text-2xl";
const p = "mt-2 text-sm text-soft sm:text-base";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl p-4 sm:p-6">
      <h1 className="text-3xl font-bold sm:text-5xl">Privacy</h1>

      <p className={`${p} mt-3`}>
        ReelNook is a small project, and it keeps very little about you.
      </p>

      <h2 className={h2}>Browsing</h2>
      <p className={p}>
        You don&apos;t need an account to browse movies, watch trailers or use
        the random pick. Nothing is asked of you.
      </p>

      <h2 className={h2}>Accounts</h2>
      <p className={p}>
        If you sign up, ReelNook stores your name, email, a protected version
        of your password, and the movies on your watchlist. A cookie keeps you
        signed in. That is all it is used for.
      </p>

      <h2 className={h2}>Third parties</h2>
      <p className={p}>
        Movie data comes from TMDB, trailers play through YouTube, and the site
        is hosted on Vercel. Each has its own privacy policy.
      </p>

      <h2 className={h2}>No selling, no ads</h2>
      <p className={p}>ReelNook does not sell your data or show ads.</p>
    </main>
  );
}