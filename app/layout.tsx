import type { Metadata } from "next";
import { Oswald, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Condensed, poster-style font for headings
const display = Oswald({
  variable: "--font-display-src",
  subsets: ["latin"],
  weight: ["500", "700"],
});

// Clean, readable font for everything else
const body = Hanken_Grotesk({
  variable: "--font-body-src",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ReelNook",
  description:
    "Find your next movie: trending titles, trailers, cast, a random pick, and a personal watchlist.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}