import type { Metadata } from "next";
import BlogListing from "./BlogListing";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://freeplayarena.com";

export const metadata: Metadata = {
  title: "Game Guides, Tips & Articles | FreePlayArena Blog",
  description:
    "Game guides, tips, and articles for free online games. How-to-play guides for 350+ games, best-of roundups, and strategy advice — all free.",
  alternates: { canonical: `${BASE_URL}/blog` },
  openGraph: {
    title: "Game Guides & Articles | FreePlayArena Blog",
    description:
      "Tips, guides, and best-of roundups for hundreds of free online games.",
    url: `${BASE_URL}/blog`,
    type: "website",
  },
};

export default function BlogPage() {
  return <BlogListing page={1} />;
}
