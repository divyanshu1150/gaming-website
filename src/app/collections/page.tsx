import type { Metadata } from "next";
import Link from "next/link";
import { COLLECTION_TOPICS, getGamesForCollection } from "@/data/collections";
import { getAllGames } from "@/lib/games";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://freeplayarena.com";

export const metadata: Metadata = {
  title: "Game Collections — Curated Free Online Game Lists",
  description:
    "Explore curated game collections — Best Chess Games, Games for Kids, Stress Relief Games, and 40+ more themed lists of free browser games.",
  alternates: { canonical: `${BASE_URL}/collections` },
  openGraph: {
    title: "Game Collections — FreePlayArena",
    description:
      "Curated lists of free browser games — Best Chess, Mahjong, Strategy, Word Games, Kids Games, and 40+ more themed collections.",
    url: `${BASE_URL}/collections`,
    type: "website",
  },
};

export default function CollectionsIndex() {
  const allGames = getAllGames();

  // Group collections by category for browsability
  const groups: Record<string, typeof COLLECTION_TOPICS> = {
    "By Audience": [],
    "By Genre": [],
    "By Situation": [],
    "Top Picks": [],
  };

  for (const t of COLLECTION_TOPICS) {
    if (t.slug.startsWith("games-for-") && !t.slug.includes("kids")) {
      groups["By Audience"].push(t);
    } else if (
      t.slug.startsWith("best-") ||
      t.slug.includes("snake") ||
      t.slug.includes("tetris") ||
      t.slug.includes("merge") ||
      t.slug.includes("sort") ||
      t.slug.includes("tile") ||
      t.slug.includes("match")
    ) {
      groups["By Genre"].push(t);
    } else if (
      t.slug.includes("work") ||
      t.slug.includes("relax") ||
      t.slug.includes("stress") ||
      t.slug.includes("quick") ||
      t.slug.includes("bored")
    ) {
      groups["By Situation"].push(t);
    } else {
      groups["Top Picks"].push(t);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      <Breadcrumbs
        items={[
          { name: "Home", url: "/" },
          { name: "Collections", url: "/collections" },
        ]}
      />

      {/* Header */}
      <div className="bg-gradient-to-r from-violet-900/40 to-pink-900/40 border border-violet-500/20 rounded-2xl p-6 sm:p-10">
        <h1 className="text-white font-bold text-3xl sm:text-4xl mb-3">
          🗂️ Game Collections
        </h1>
        <p className="text-gray-300 text-sm sm:text-base max-w-2xl leading-relaxed">
          {COLLECTION_TOPICS.length} curated themed lists of free browser games — by audience, by genre,
          by mood, and by situation. Find the perfect game for your moment.
        </p>
      </div>

      {/* Group sections */}
      {Object.entries(groups).map(([groupName, topics]) =>
        topics.length === 0 ? null : (
          <section key={groupName}>
            <h2 className="text-white font-bold text-xl sm:text-2xl mb-5">{groupName}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {topics.map((t) => {
                const gameCount = getGamesForCollection(t, allGames).length;
                return (
                  <Link
                    key={t.slug}
                    href={`/collections/${t.slug}`}
                    className="group bg-[#1a1a2e] hover:bg-[#22223b] border border-white/10 hover:border-violet-500/30 rounded-xl p-5 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-3xl shrink-0" aria-hidden="true">
                        {t.emoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-white font-semibold text-sm sm:text-base group-hover:text-violet-300 transition-colors">
                          {t.title}
                        </h3>
                        <p className="text-gray-400 text-xs mt-1 line-clamp-2">{t.intro}</p>
                        <p className="text-violet-400 text-xs mt-2 font-medium">
                          {gameCount} game{gameCount !== 1 ? "s" : ""} →
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )
      )}
    </div>
  );
}
