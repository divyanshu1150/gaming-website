import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getGameBySlug, getAllGameSlugs } from "@/lib/games";
import GameEmbed from "@/components/game/GameEmbed";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://freeplayarena.com";

interface EmbedPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllGameSlugs();
}

export async function generateMetadata({ params }: EmbedPageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) return {};

  return {
    title: { absolute: `Play ${game.title} — Embed | FreePlayArena` },
    description: `Embed ${game.title} on your site. Free HTML5 browser game from FreePlayArena.`,
    // Embeds shouldn't compete with canonical game pages in search
    robots: { index: false, follow: true },
    alternates: { canonical: `${BASE_URL}/games/${slug}` },
  };
}

/**
 * Embed page — designed to be loaded inside an <iframe> on third-party sites.
 * Renders ONLY the game + minimal branding/attribution back to FreePlayArena.
 *
 * Use case: blogs, gaming portals, and Discord servers can embed our games
 * with a single iframe, automatically including a backlink to our domain.
 *
 * Usage:
 *   <iframe
 *     src="https://freeplayarena.com/embed/2048-classic"
 *     width="800" height="600" frameborder="0"
 *     allow="autoplay; fullscreen; pointer-lock"
 *   ></iframe>
 */
export default async function EmbedPage({ params }: EmbedPageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  return (
    <div className="min-h-screen bg-[#0f0f1a] flex flex-col">
      {/* Tiny branded header — clickable backlink */}
      <header className="bg-[#1a1a2e] border-b border-white/10 px-3 py-2 flex items-center justify-between text-xs">
        <div className="text-white font-semibold truncate flex items-center gap-2">
          <span aria-hidden="true">🎮</span>
          <span>{game.title}</span>
        </div>
        <a
          href={`${BASE_URL}/games/${game.slug}?utm_source=embed`}
          target="_blank"
          rel="noopener"
          className="text-violet-400 hover:text-violet-300 shrink-0 ml-2"
        >
          FreePlayArena ↗
        </a>
      </header>

      {/* Game */}
      <main className="flex-1 flex items-center justify-center p-2">
        <div className="w-full max-w-5xl">
          <GameEmbed game={game} />
        </div>
      </main>

      {/* Tiny footer attribution */}
      <footer className="bg-[#1a1a2e] border-t border-white/10 px-3 py-2 text-center">
        <a
          href={`${BASE_URL}?utm_source=embed&utm_medium=widget&utm_campaign=${encodeURIComponent(game.slug)}`}
          target="_blank"
          rel="noopener"
          className="text-gray-400 hover:text-violet-400 text-xs"
        >
          🎮 Powered by FreePlayArena — 400+ free games, no download
        </a>
      </footer>
    </div>
  );
}
