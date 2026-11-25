import Link from "next/link";

const linkClass = "text-soft hover:text-foreground";

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-line bg-surface sm:mt-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-sm">
        <nav aria-label="Footer">
          <ul className="flex gap-5">
            <li>
              <Link href="/about" className={linkClass}>
                About
              </Link>
            </li>
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy
              </Link>
            </li>
            <li>
              <a href="/feed.xml" className={linkClass}>
                RSS
              </a>
            </li>
          </ul>
        </nav>

        <p className="text-muted">
          Movie data from{" "}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            TMDB
          </a>
          . Not endorsed or certified by TMDB.
        </p>
      </div>
    </footer>
  );
}