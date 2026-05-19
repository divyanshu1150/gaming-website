import type { Metadata } from "next";
import Link from "next/link";
import { getAllGames } from "@/lib/games";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://freeplayarena.com";

export const metadata: Metadata = {
  title: "Embed Free Games on Your Site — Free Game Widget",
  description:
    "Embed any of 400+ free HTML5 games on your blog or website with one iframe. Free embed widget, no API key, no signup. Attribution links back to FreePlayArena.",
  keywords: [
    "embed games on website",
    "free game widget",
    "html5 game embed",
    "embed games on blog",
    "iframe games",
    "free games widget for website",
    "embed game on site",
  ],
  alternates: { canonical: `${BASE_URL}/embed-games` },
  openGraph: {
    title: "Embed Free Games on Your Site",
    description: "Free embed widget — 400+ HTML5 games, one iframe, no signup.",
    url: `${BASE_URL}/embed-games`,
    type: "website",
  },
};

export default function EmbedGamesPage() {
  const allGames = getAllGames();
  const featured = allGames
    .filter((g) => g.embedType === "other" || g.embedType === "self-hosted")
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 12);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
      {/* Hero */}
      <div className="bg-gradient-to-r from-violet-900/40 to-pink-900/40 border border-violet-500/20 rounded-2xl p-5 sm:p-10">
        <div className="inline-flex items-center gap-2 bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs font-semibold px-3 py-1 rounded-full mb-4">
          <span aria-hidden="true">🧩</span>
          Free Embed Widget
        </div>
        <h1 className="text-white font-bold text-2xl sm:text-4xl mb-3">
          Embed Free Games on Your Site
        </h1>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl">
          Add any of <strong className="text-white">400+ free browser games</strong> to your site,
          blog, or Discord with a single iframe. No API key. No signup. No bandwidth limits. Just
          copy and paste.
        </p>
      </div>

      {/* Quick start */}
      <section className="bg-[#1a1a2e] rounded-2xl p-5 sm:p-8 space-y-4">
        <h2 className="text-white font-bold text-lg sm:text-xl">Quick Start</h2>
        <p className="text-gray-300 text-sm">
          Replace <code className="bg-black/40 px-1.5 py-0.5 rounded text-violet-300">GAME-SLUG</code>{" "}
          with the slug of the game you want to embed. Get slugs from any game URL:{" "}
          <code className="bg-black/40 px-1.5 py-0.5 rounded text-violet-300">
            /games/<strong className="text-white">[slug]</strong>
          </code>
          .
        </p>
        <pre className="bg-black/40 rounded-lg p-4 overflow-x-auto text-xs sm:text-sm text-green-300 whitespace-pre-wrap break-all">
{`<iframe
  src="${BASE_URL}/embed/GAME-SLUG"
  width="100%"
  height="600"
  frameborder="0"
  allow="autoplay; fullscreen; pointer-lock"
  loading="lazy"
></iframe>`}
        </pre>
      </section>

      {/* Popular embed slugs */}
      <section>
        <h2 className="text-white font-bold text-lg sm:text-xl mb-4">
          Most Popular Games to Embed
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {featured.map((g) => (
            <div
              key={g.slug}
              className="bg-[#1a1a2e] border border-white/10 rounded-xl p-3"
            >
              <p className="text-white text-sm font-semibold truncate">{g.title}</p>
              <code className="block text-[11px] sm:text-xs text-violet-300 bg-black/40 px-2 py-1 rounded mt-1.5 truncate">
                /embed/{g.slug}
              </code>
              <Link
                href={`/games/${g.slug}`}
                className="inline-block text-violet-400 hover:text-violet-300 text-xs mt-1.5"
              >
                Preview →
              </Link>
            </div>
          ))}
        </div>
        <Link
          href="/games"
          className="inline-block mt-4 text-violet-400 hover:text-violet-300 text-sm"
        >
          Browse all 400+ games →
        </Link>
      </section>

      {/* FAQ */}
      <section className="bg-[#1a1a2e] rounded-2xl p-5 sm:p-8 space-y-5">
        <h2 className="text-white font-bold text-lg sm:text-xl">FAQ</h2>
        {[
          {
            q: "Is the embed widget really free?",
            a: "Yes — 100% free, no signup, no API key, no rate limits, no attribution required (though we appreciate it). Use any game as long as you'd like.",
          },
          {
            q: "What's the catch?",
            a: "There's no catch. The embed page does include a small 'Powered by FreePlayArena' footer with a link back — this helps us. If you want to remove it, contact us about a partnership.",
          },
          {
            q: "Are these games safe to embed?",
            a: "Yes. Embeds run sandboxed iframes that can't access your site's data. The same security model applies regardless of where the iframe loads.",
          },
          {
            q: "Can I embed on a Squarespace / Wix / WordPress site?",
            a: "Yes. All major site builders support iframe embeds. Paste the code into a Custom HTML / Embed block.",
          },
          {
            q: "Will embedded games work on mobile?",
            a: "Yes. All games are HTML5 and responsive. They'll work in any modern mobile browser.",
          },
        ].map(({ q, a }) => (
          <div key={q}>
            <h3 className="text-white font-semibold text-sm mb-1">{q}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{a}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
