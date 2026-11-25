"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import ReelLogo from "@/components/ReelLogo";
import { authClient } from "@/lib/auth-client";

export default function HeaderNav({
  userName,
  count,
}: {
  userName: string | null;
  count: number;
}) {
  const router = useRouter();
  const signedIn = userName !== null;

  async function handleSignOut() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:py-4">
        <Link
          href="/"
          aria-label="ReelNook home"
          className="flex shrink-0 items-center gap-2 text-foreground"
        >
          <ReelLogo className="h-6 w-6 sm:h-8 sm:w-8" />
          <span className="hidden font-display text-2xl font-extrabold tracking-wide whitespace-nowrap sm:inline">
            ReelNook
          </span>
        </Link>

        <div className="flex items-center gap-3 text-sm whitespace-nowrap sm:gap-4 sm:text-base">
          <a
            href="/random"
            className="hidden text-soft hover:text-foreground sm:inline"
          >
            Random pick
          </a>
          <Link
            href="/watchlist"
            className="flex items-center gap-1.5 text-soft hover:text-foreground"
          >
            Watchlist
            {signedIn && count > 0 && (
              <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-accent-fg">
                {count}
              </span>
            )}
          </Link>

          {signedIn ? (
            <>
              <span className="hidden max-w-32 truncate text-muted sm:inline">
                {userName}
              </span>
              <button
                onClick={handleSignOut}
                className="rounded-lg border border-line px-3 py-1 text-soft hover:border-muted hover:text-foreground"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/sign-in" className="text-soft hover:text-foreground">
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="rounded-lg bg-accent px-2.5 py-1 text-sm font-semibold text-accent-fg hover:opacity-90"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}