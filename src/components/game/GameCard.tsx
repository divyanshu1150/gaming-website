import Link from "next/link";
import type { ListGame } from "@/lib/games";
import GameThumbnail from "./GameThumbnail";

interface GameCardProps {
  game: ListGame;
  priority?: boolean;
}

function formatPlays(plays: number): string {
  if (plays >= 1000000) return `${(plays / 1000000).toFixed(1)}M`;
  if (plays >= 1000) return `${(plays / 1000).toFixed(0)}K`;
  return plays.toString();
}

export default function GameCard({ game, priority = false }: GameCardProps) {
  return (
    <Link
      href={`/games/${game.slug}`}
      className="group block bg-[#1a1a2e] rounded-xl overflow-hidden hover:bg-[#22223b] hover:scale-[1.03] transition-all duration-200 hover:shadow-lg hover:shadow-violet-900/30"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-[#111] overflow-hidden">
        <GameThumbnail
          src={game.thumbnail}
          alt={game.thumbnailAlt}
          title={game.title}
          priority={priority}
        />
        {game.featured && (
          <span className="absolute top-2 left-2 bg-violet-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
            Featured
          </span>
        )}
        {game.embedType === "gamemonetize" && (
          <span className="absolute bottom-2 right-2 bg-black/70 text-gray-300 text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1">
            📢 Has Ads
          </span>
        )}
        {(game.embedType === "other" || game.embedType === "self-hosted") && (
          <span className="absolute bottom-2 right-2 bg-green-600/80 text-white text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1">
            ✓ Ad Free
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-2.5 sm:p-3">
        <h3 className="text-white font-semibold text-xs sm:text-sm truncate group-hover:text-violet-300 transition-colors">
          {game.title}
        </h3>
        <div className="flex items-center justify-between mt-1 gap-2">
          <span className="text-gray-400 text-[10px] sm:text-xs capitalize truncate">{game.category}</span>
          <span className="text-gray-400 text-[10px] sm:text-xs shrink-0">{formatPlays(game.plays)}</span>
        </div>
      </div>
    </Link>
  );
}
