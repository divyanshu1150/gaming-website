import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllGames } from "@/lib/games";
import {
  COLLECTION_TOPICS,
  getCollectionBySlug,
  getAllCollectionSlugs,
  getGamesForCollection,
  MIN_INDEXABLE_GAMES,
} from "@/data/collections";
import GameGrid from "@/components/game/GameGrid";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { CollectionPageSchema, FAQPageSchema } from "@/components/seo/JsonLd";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://freeplayarena.com";

interface CollectionPageProps {
  params: Promise<{ topic: string }>;
}

export async function generateStaticParams() {
  return getAllCollectionSlugs().map((topic) => ({ topic }));
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { topic } = await params;
  const collection = getCollectionBySlug(topic);
  if (!collection) return {};

  const gameCount = getGamesForCollection(collection, getAllGames()).length;

  return {
    robots: gameCount < MIN_INDEXABLE_GAMES ? { index: false, follow: true } : undefined,
    title: { absolute: `${collection.metaTitle} | FreePlayArena` },
    description: collection.metaDescription,
    alternates: { canonical: `${BASE_URL}/collections/${collection.slug}` },
    openGraph: {
      title: collection.metaTitle,
      description: collection.metaDescription,
      url: `${BASE_URL}/collections/${collection.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: collection.metaTitle,
      description: collection.metaDescription,
    },
  };
}

const DEFAULT_FAQS = [
  {
    question: "Are these games free to play?",
    answer:
      "Yes — every game on FreePlayArena is completely free. No subscription, no credit card, no account required. The site is supported by advertising.",
  },
  {
    question: "Do I need to download anything?",
    answer:
      "No. All games run instantly in your browser using HTML5. They work on desktop, laptop, Chromebook, tablet, and mobile without any downloads or installations.",
  },
  {
    question: "Will these games work on my phone?",
    answer:
      "Most games here are mobile-friendly and work in any modern mobile browser on iOS and Android. Some games designed for keyboard/mouse may not be optimal on touch, but they will still run.",
  },
];

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { topic } = await params;
  const collection = getCollectionBySlug(topic);
  if (!collection) notFound();

  const allGames = getAllGames();
  const games = getGamesForCollection(collection, allGames);

  // If a collection has 0 games, render but hint the user
  const faqs = collection.faqs ?? DEFAULT_FAQS;

  // Browse-more sidebar suggestions
  const otherCollections = COLLECTION_TOPICS.filter(
    (t) => t.slug !== collection.slug
  ).slice(0, 12);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      <CollectionPageSchema
        name={collection.h1}
        description={collection.metaDescription}
        url={`/collections/${collection.slug}`}
        games={games}
      />
      <FAQPageSchema faqs={faqs} />
      <Breadcrumbs
        items={[
          { name: "Home", url: "/" },
          { name: "Collections", url: "/collections" },
          { name: collection.title, url: `/collections/${collection.slug}` },
        ]}
      />

      {/* Hero */}
      <div className="bg-gradient-to-r from-violet-900/40 to-indigo-900/40 border border-violet-500/20 rounded-2xl p-5 sm:p-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl sm:text-5xl" aria-hidden="true">
            {collection.emoji}
          </span>
          <h1 className="text-white font-bold text-2xl sm:text-4xl leading-tight">
            {collection.h1}
          </h1>
        </div>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl">
          {collection.intro}
        </p>
        <p className="text-gray-400 text-xs sm:text-sm mt-3">
          {games.length} free game{games.length !== 1 ? "s" : ""} — no download, no sign-up.
        </p>
      </div>

      {/* Game grid */}
      <section>
        {games.length > 0 ? (
          <GameGrid games={games} priorityCount={8} />
        ) : (
          <div className="bg-[#1a1a2e] rounded-xl p-8 text-center">
            <p className="text-gray-400 mb-4">
              We&apos;re adding more games to this collection soon!
            </p>
            <Link
              href="/games"
              className="inline-block px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white rounded-lg transition-colors"
            >
              Browse All Games
            </Link>
          </div>
        )}
      </section>

      {/* SEO long-form content */}
      <section className="bg-[#1a1a2e] rounded-2xl p-5 sm:p-8 max-w-3xl space-y-4">
        <h2 className="text-white font-bold text-lg sm:text-xl">
          About {collection.title}
        </h2>
        <p className="text-gray-300 text-sm leading-relaxed">{collection.longContent}</p>

        <div className="pt-4 border-t border-white/10">
          <h2 className="text-white font-bold text-base sm:text-lg mb-4">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.question}>
                <h3 className="text-white font-semibold text-sm mb-1">{f.question}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related collections */}
      {collection.related && collection.related.length > 0 && (
        <section>
          <h2 className="text-white font-semibold mb-4 text-base sm:text-lg">
            Related Collections
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {collection.related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="py-3 px-4 bg-[#1a1a2e] hover:bg-[#22223b] border border-white/10 text-gray-300 hover:text-white text-sm rounded-xl transition-all text-center"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* All collections */}
      <section>
        <h2 className="text-white font-semibold mb-4 text-base sm:text-lg">
          Browse More Collections
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {otherCollections.map((t) => (
            <Link
              key={t.slug}
              href={`/collections/${t.slug}`}
              className="flex items-center gap-2 py-2 px-3 bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white text-xs sm:text-sm transition-colors"
            >
              <span aria-hidden="true">{t.emoji}</span>
              <span className="truncate">{t.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
