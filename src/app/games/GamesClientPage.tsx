"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { ListGame } from "@/lib/games";
import { searchGames } from "@/lib/search";
import { CATEGORIES } from "@/lib/categories";
import GameGrid from "@/components/game/GameGrid";
import SearchBar from "@/components/search/SearchBar";
import CategoryNav from "@/components/category/CategoryNav";
import AdSlot from "@/components/ads/AdSlot";

interface GamesClientPageProps {
  games: ListGame[];
}

/** Reads ?q= on the client. Kept in its own Suspense boundary so the game grid
 *  still renders into the static HTML at build time. */
function QuerySync({ onChange }: { onChange: (q: string) => void }) {
  const q = useSearchParams().get("q") ?? "";
  useEffect(() => onChange(q), [q, onChange]);
  return null;
}

const PAGE_SIZE = 60;

export default function GamesClientPage({ games }: GamesClientPageProps) {
  const [urlQuery, setUrlQuery] = useState("");
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const handleSearch = useCallback((q: string) => {
    setQuery(q);
    setVisible(PAGE_SIZE);
  }, []);

  const handleUrlQuery = useCallback((q: string) => {
    setUrlQuery(q);
    setQuery(q);
    setVisible(PAGE_SIZE);
  }, []);

  const selectCategory = (slug: string) => {
    setActiveCategory(slug);
    setVisible(PAGE_SIZE);
  };

  const filtered = useMemo(() => {
    let result = games;
    if (activeCategory !== "all") {
      result = result.filter((g) => g.category === activeCategory);
    }
    if (query.trim()) {
      result = searchGames(result, query);
    }
    return result;
  }, [games, query, activeCategory]);

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <QuerySync onChange={handleUrlQuery} />
      </Suspense>
      {/* Search + filter bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <SearchBar key={urlQuery} initialQuery={urlQuery} onSearch={handleSearch} />
        <p className="text-gray-400 text-sm shrink-0">
          {filtered.length} game{filtered.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Category pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => selectCategory("all")}
          className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            activeCategory === "all"
              ? "bg-violet-600 text-white"
              : "bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white"
          }`}
        >
          🎮 All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => selectCategory(cat.slug)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === cat.slug
                ? "bg-violet-600 text-white"
                : "bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white"
            }`}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      <AdSlot format="banner" className="w-full" />

      <GameGrid
        games={filtered.slice(0, visible)}
        emptyMessage={`No games found${query ? ` for "${query}"` : ""}.`}
        priorityCount={8}
      />

      {filtered.length > visible && (
        <div className="text-center">
          <button
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-colors"
          >
            Show more games ({filtered.length - visible} left)
          </button>
        </div>
      )}
    </div>
  );
}
