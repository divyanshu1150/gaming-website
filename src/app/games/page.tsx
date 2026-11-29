import type { Metadata } from "next";
import Link from "next/link";
import { getAllGames, toListGame } from "@/lib/games";
import { CATEGORIES } from "@/lib/categories";
import { FAQPageSchema } from "@/components/seo/JsonLd";
import GamesClientPage from "./GamesClientPage";

interface GamesPageProps {
  searchParams: Promise<{ q?: string }>;
}

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://freeplayarena.com";

export const metadata: Metadata = {
  title: "Free Online Games — Play 650+ Games, No Download",
  description:
    "Play 650+ free online games in your browser — action, puzzle, racing, sports, and classics like Sudoku, Chess, and Solitaire. No download, no sign-up.",
  keywords: ["free online games", "play games online free", "browser games", "html5 games", "no download games"],
  alternates: { canonical: `${BASE_URL}/games` },
  openGraph: {
    title: "Free Online Games — 650+ Browser Games",
    description: "Browse and search 650+ free online games. No download, no sign-up.",
    url: `${BASE_URL}/games`,
    type: "website",
  },
};

const POPULAR_COLLECTIONS = [
  { label: "Car Games", href: "/collections/car-games" },
  { label: "Games Like Slope", href: "/collections/games-like-slope" },
  { label: "Running Games", href: "/collections/running-games" },
  { label: "Best Chess Games", href: "/collections/best-chess-games" },
  { label: "Best Word Games", href: "/collections/best-word-games" },
  { label: "Match 3 Games", href: "/collections/best-match-3-games" },
  { label: "2 Player Games", href: "/2-player-games" },
  { label: "Unblocked Games", href: "/unblocked-games" },
  { label: "Ad Free Games", href: "/ad-free-games" },
  { label: "Games for Kids", href: "/free-games-for-kids" },
];

const CLASSICS = [
  { label: "Sudoku", href: "/games/sudoku" },
  { label: "Solitaire", href: "/games/solitairey" },
  { label: "Chess", href: "/games/ultimate-chess" },
  { label: "2048", href: "/games/2048" },
  { label: "Minesweeper", href: "/games/minesweeper" },
  { label: "Wordle", href: "/games/wordle" },
  { label: "Snake", href: "/games/snake" },
  { label: "Mahjong", href: "/games/mahjong-solitaire-mah" },
];

const FAQS = [
  {
    question: "Are these games really free?",
    answer:
      "Yes. Every game on FreePlayArena is free to play, with no subscription or payment. Some games show ads from their developers inside the game; the ad-free games section lists the ones that don't.",
  },
  {
    question: "Do I need to download or install anything?",
    answer:
      "No. All games are HTML5 browser games and start instantly in Chrome, Edge, Firefox, or Safari. There is nothing to install and no account to create.",
  },
  {
    question: "Can I play on my phone or a school Chromebook?",
    answer:
      "Yes. Most games support touch controls and run on phones and tablets, and every game works in Chrome on a Chromebook.",
  },
  {
    question: "How do I find a specific game?",
    answer:
      "Use the search box at the top of this page, filter by category, or browse a themed collection such as car games, word games, or 2 player games.",
  },
];

export default async function GamesPage({ searchParams }: GamesPageProps) {
  const params = await searchParams;
  const games = getAllGames();
  const count = Math.floor(games.length / 50) * 50;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      <FAQPageSchema faqs={FAQS} />

      <div>
        <h1 className="text-white font-bold text-2xl sm:text-3xl mb-2">Free Online Games</h1>
        <p className="text-gray-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Play {count}+ free online games right in your browser — no download, no account.
          Search by name, filter by category, or jump into a classic like{" "}
          <Link href="/games/sudoku" className="text-violet-400 hover:underline">Sudoku</Link>,{" "}
          <Link href="/games/solitairey" className="text-violet-400 hover:underline">Solitaire</Link>, or{" "}
          <Link href="/games/ultimate-chess" className="text-violet-400 hover:underline">Chess</Link>.
        </p>
      </div>

      <GamesClientPage games={games.map(toListGame)} initialQuery={params.q ?? ""} />

      <section className="bg-[#1a1a2e] rounded-2xl p-5 sm:p-8 space-y-6">
        <div>
          <h2 className="text-white font-bold text-lg mb-3">Browse by Category</h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="px-3 py-1.5 bg-white/5 hover:bg-violet-600 text-gray-300 hover:text-white text-sm rounded-lg transition-colors"
              >
                {c.icon} {c.name} Games
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-white font-bold text-lg mb-3">Popular Collections</h2>
          <div className="flex flex-wrap gap-2">
            {POPULAR_COLLECTIONS.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="px-3 py-1.5 bg-white/5 hover:bg-violet-600 text-gray-300 hover:text-white text-sm rounded-lg transition-colors"
              >
                {c.label}
              </Link>
            ))}
            <Link href="/collections" className="px-3 py-1.5 text-violet-400 hover:text-violet-300 text-sm">
              All collections →
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-white font-bold text-lg mb-3">Classic Games You Can Play Free</h2>
          <p className="text-gray-400 text-sm mb-3">
            Each of these has a full guide with rules and strategy tips on its game page.
          </p>
          <div className="flex flex-wrap gap-2">
            {CLASSICS.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="px-3 py-1.5 bg-white/5 hover:bg-violet-600 text-gray-300 hover:text-white text-sm rounded-lg transition-colors"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-white font-bold text-lg">Frequently Asked Questions</h2>
        {FAQS.map((f) => (
          <div key={f.question} className="bg-[#1a1a2e] rounded-xl p-5">
            <h3 className="text-white font-semibold text-sm mb-1">{f.question}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{f.answer}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
