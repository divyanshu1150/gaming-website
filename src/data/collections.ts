import type { Game } from "@/types/game";

export interface CollectionTopic {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  longContent: string;
  emoji: string;
  // Filter function (preferred) OR curated slugs
  filter?: (game: Game) => boolean;
  curatedSlugs?: string[];
  // Sort key (default: rating)
  sortBy?: "rating" | "plays" | "newest";
  // Max games to show
  limit?: number;
  faqs?: { question: string; answer: string }[];
  related?: { label: string; href: string }[];
  group?: "By Audience" | "By Genre" | "By Situation" | "Games Like…" | "Top Picks";
}

/** Collections with fewer games than this are noindexed as thin content. */
export const MIN_INDEXABLE_GAMES = 6;

const lc = (s: string) => s.toLowerCase();
const hasTag = (g: Game, t: string | string[]) => {
  const tags = Array.isArray(t) ? t : [t];
  return g.tags?.some((gt) => tags.some((tt) => lc(gt).includes(lc(tt))));
};
// Whole-word match on title + tags, so "cat" doesn't match "category".
const hasWord = (g: Game, words: string[]) => {
  const hay = lc(`${g.title} ${g.tags?.join(" ") ?? ""}`);
  return words.some((w) => new RegExp(`\\b${w}s?\\b`).test(hay));
};
const inTitle = (g: Game, kw: string | string[]) => {
  const kws = Array.isArray(kw) ? kw : [kw];
  return kws.some((k) => lc(g.title).includes(lc(k)));
};

export const COLLECTION_TOPICS: CollectionTopic[] = [
  // ─── BY AUDIENCE ──────────────────────────────────────────────
  {
    slug: "games-for-toddlers",
    title: "Games for Toddlers",
    h1: "Free Games for Toddlers — Ages 2-4",
    emoji: "👶",
    metaTitle: "Free Games for Toddlers — Safe Online Games for Ages 2-4",
    metaDescription:
      "Safe, simple free online games for toddlers ages 2-4. Tap-and-play, colorful, no instructions needed. Works on any tablet or phone, no download.",
    intro: "Simple tap-and-play games for the youngest players. Bright colors, soft sounds, no reading required, and no scary content.",
    longContent:
      "Finding good games for toddlers online is genuinely hard — most sites are full of ads, popups, or content that's age-inappropriate. Every game here is hand-picked for the 2-4 age range: simple controls (mostly just tapping), colorful visuals, no time pressure, and no failure states that frustrate young players. Animal games and coloring games are especially popular at this age because they let toddlers explore without rules. Tablets work best — the touchscreen interface is naturally intuitive for little hands.",
    filter: (g) =>
      hasTag(g, ["kid", "animal", "cute", "cartoon", "coloring", "baby", "easy"]) &&
      !hasTag(g, ["zombie", "shoot", "gun", "blood", "horror", "scary"]) &&
      g.category !== "racing" && g.category !== "action",
    related: [
      { label: "Free Games for Kids", href: "/free-games-for-kids" },
      { label: "Coloring Games", href: "/tag/coloring" },
      { label: "Animal Games", href: "/tag/animal" },
    ],
  },
  {
    slug: "games-for-teens",
    title: "Games for Teens",
    h1: "Best Free Online Games for Teens",
    emoji: "🎮",
    metaTitle: "Best Free Online Games for Teens — No Download Browser Games",
    metaDescription:
      "The best free online games for teenagers. Action, puzzle, racing, and strategy games — no download, no sign-up. Works on phone, tablet, and Chromebook.",
    intro: "Games picked for the 13-19 age range — competitive, skill-based, and addictive enough for serious sessions but quick enough for school breaks.",
    longContent:
      "Teens want games that feel rewarding without requiring a 4-hour install or a console. These browser-based picks span everything: fast-paced action, strategic puzzles, competitive multiplayer, and idle/clicker games for background play. All work on Chromebooks (so they survive school filters), phones, and tablets. None require accounts or in-app purchases — just instant fun.",
    filter: (g) =>
      g.rating >= 4.0 &&
      !hasTag(g, ["kid", "toddler", "baby"]) &&
      (g.category === "action" || g.category === "puzzle" || g.category === "racing" || hasTag(g, ["strategy", "io", "competitive", "skill"])),
    sortBy: "plays",
    related: [
      { label: "Action Games", href: "/category/action" },
      { label: "Unblocked Games", href: "/unblocked-games" },
      { label: "Best IO Games", href: "/best-io-games" },
    ],
  },
  {
    slug: "games-for-adults",
    title: "Games for Adults",
    h1: "Free Online Games for Adults",
    emoji: "🍷",
    metaTitle: "Best Free Online Games for Adults — Browser Games, No Download",
    metaDescription:
      "Free online games for adults — strategy, puzzles, classic card games, and brain-training titles. No download, no sign-up. Perfect for a quick break.",
    intro: "Mature, mind-engaging games for adult players. Strategy, deep puzzles, card games, and brain-training — all free, all in your browser.",
    longContent:
      "Browser games for adults are often the best kind of games: thoughtful, calm, and rewarding without demanding hours of grinding. The selection here leans heavily into classics — Chess, Sudoku, Mahjong, Solitaire — alongside modern thinking puzzles. Perfect for a coffee break, a wind-down after work, or a long flight. None of these games require a phone number, an email, or a credit card.",
    filter: (g) =>
      g.rating >= 4.0 &&
      (hasTag(g, ["strategy", "brain", "logic", "classic", "puzzle", "chess", "board", "card"]) ||
        g.category === "puzzle"),
    sortBy: "rating",
    related: [
      { label: "Brain Games", href: "/brain-games" },
      { label: "Puzzle Games", href: "/puzzle-games" },
      { label: "Classic Games", href: "/classic-games" },
    ],
  },
  {
    slug: "games-for-seniors",
    title: "Games for Seniors",
    h1: "Free Online Games for Seniors",
    emoji: "♟️",
    metaTitle: "Free Online Games for Seniors — Brain & Memory Games",
    metaDescription:
      "Free online games for seniors — classic card games, mahjong, solitaire, sudoku, chess, and brain training. Easy to learn, no download, gentle pace.",
    intro: "Calm, familiar games for older adults. Large clear visuals, no time pressure, and games most people already know how to play.",
    longContent:
      "These picks prioritize what makes browser games great for seniors: familiar rules, no aggressive flashing animations, no in-game ads disrupting concentration, and games where you can take all the time you want. Mahjong Solitaire, Sudoku, classic Solitaire, and Chess are evergreen favorites for a reason — they're calming, mentally engaging, and you never quite master them. All games run on any device, including older tablets, and require no setup.",
    filter: (g) =>
      g.rating >= 4.0 &&
      hasTag(g, ["classic", "solitaire", "mahjong", "sudoku", "card", "chess", "board", "brain", "logic", "memory"]),
    related: [
      { label: "Brain Games", href: "/brain-games" },
      { label: "Classic Games", href: "/classic-games" },
      { label: "Ad Free Games", href: "/ad-free-games" },
    ],
  },
  {
    slug: "games-for-girls",
    title: "Games for Girls",
    h1: "Free Online Games for Girls",
    emoji: "🌸",
    metaTitle: "Free Online Games for Girls — Dress Up, Coloring, Puzzles",
    metaDescription:
      "Free online games for girls — coloring, dress up, animals, puzzles, and creative games. No download, no sign-up, plays instantly in any browser.",
    intro: "A curated collection of girl-friendly games — coloring, fashion, animal care, and creative puzzles.",
    longContent:
      "Note that this is just one collection — almost every game on FreePlayArena is enjoyed by all genders. These games are categorized this way because they're commonly searched for under this label. The picks lean toward creative, animal, and puzzle games that historically appeal to girls based on play data.",
    filter: (g) =>
      hasTag(g, ["girl", "girls", "fashion", "coloring", "animal", "cute", "dress", "make"]) &&
      !hasTag(g, ["zombie", "shoot", "gun", "blood"]),
    related: [
      { label: "Coloring Games", href: "/tag/coloring" },
      { label: "Animal Games", href: "/tag/animal" },
      { label: "Free Games for Kids", href: "/free-games-for-kids" },
    ],
  },
  {
    slug: "games-for-boys",
    title: "Games for Boys",
    h1: "Free Online Games for Boys",
    emoji: "🏎️",
    metaTitle: "Free Online Games for Boys — Action, Racing, Sports",
    metaDescription:
      "Free online games for boys — action, racing, sports, fighting, and adventure games. No download, no sign-up, instant play in your browser.",
    intro: "Action-packed games tagged for boys — racing, fighting, sports, and adventure.",
    longContent:
      "Like the games-for-girls collection, this is one of many ways to slice our library. Every game on the site is enjoyed by all genders. These picks group titles that are commonly searched as 'games for boys' — they tend toward action, racing, sports, and competitive themes based on play data and tag conventions used by game publishers.",
    filter: (g) =>
      (hasTag(g, ["boy", "boys", "fight", "battle", "race", "shoot", "sport"]) ||
        g.category === "racing" || g.category === "sports" || g.category === "action") &&
      g.rating >= 3.8,
    sortBy: "plays",
    related: [
      { label: "Action Games", href: "/category/action" },
      { label: "Racing Games", href: "/category/racing" },
      { label: "Sports Games", href: "/category/sports" },
    ],
  },

  // ─── BY GENRE / MECHANIC ──────────────────────────────────────
  {
    slug: "best-chess-games",
    title: "Best Chess Games",
    h1: "Best Free Chess Games Online",
    emoji: "♟️",
    metaTitle: "Best Free Chess Games Online — Play Chess in Browser",
    metaDescription:
      "Play free chess online — no download, no account. AI opponents at every level, plus chess puzzles and variants. Best browser chess games on the web.",
    intro: "Free online chess — play against AI at every difficulty, or pass-and-play with a friend.",
    longContent:
      "Chess is the perfect browser game: no time pressure, infinite depth, instant start, and free to play. The picks here include classic chess vs computer, chess puzzles, and modern variants. Whether you're learning the rules or chasing 2000 elo, browser chess removes every barrier — no board, no clock, no setup, just open and play.",
    curatedSlugs: ["ultimate-chess", "aichessgame"],
    filter: (g) => hasTag(g, ["chess", "board", "strategy"]) || inTitle(g, "chess"),
    related: [
      { label: "2 Player Games", href: "/2-player-games" },
      { label: "Brain Games", href: "/brain-games" },
      { label: "Strategy Games", href: "/collections/best-strategy-games" },
    ],
  },
  {
    slug: "best-mahjong-games",
    title: "Best Mahjong Games",
    h1: "Best Free Mahjong Games Online",
    emoji: "🀄",
    metaTitle: "Best Free Mahjong Games Online — Browser Mahjong",
    metaDescription:
      "Play free Mahjong online — tile matching, solitaire mahjong, and classic mahjong variants. No download, no sign-up, instant browser play.",
    intro: "Free Mahjong Solitaire and tile-matching games — relax with the most meditative puzzle format ever made.",
    longContent:
      "Mahjong Solitaire is one of the most relaxing puzzle games in existence. The browser-based versions here capture the meditative quality of physically clearing a tile board without losing pieces or needing a stable surface. Play on phone during a commute, on tablet on the couch, or on desktop during a work break. No accounts, no ads inside the games, no nonsense.",
    filter: (g) => hasTag(g, "mahjong") || inTitle(g, ["mahjong", "tile match"]),
    curatedSlugs: ["mahjong-solitaire-mah"],
    related: [
      { label: "Solitaire Games", href: "/collections/best-card-games" },
      { label: "Tile Match Games", href: "/collections/best-tile-games" },
      { label: "Ad Free Games", href: "/ad-free-games" },
    ],
  },
  {
    slug: "best-card-games",
    title: "Best Card Games",
    h1: "Best Free Card Games Online",
    emoji: "🃏",
    metaTitle: "Best Free Card Games Online — Solitaire, Poker, More",
    metaDescription:
      "Play free card games online — Solitaire, Klondike, FreeCell, Spider, and more. No download, no sign-up, no in-game ads on the classics.",
    intro: "Classic card games in your browser — Solitaire variants, card matching, and strategy.",
    longContent:
      "Card games are the original casual game format — they predate computers by centuries and remain perfect for solo play. Browser versions remove the deck-shuffling overhead while keeping the satisfaction of clean wins. Klondike Solitaire here uses the same rules you grew up with, just with a faster restart button.",
    filter: (g) => hasTag(g, ["card", "solitaire", "klondike"]) || inTitle(g, ["solitaire", "card"]),
    related: [
      { label: "Mahjong Games", href: "/collections/best-mahjong-games" },
      { label: "Classic Games", href: "/classic-games" },
      { label: "Games for Adults", href: "/collections/games-for-adults" },
    ],
  },
  {
    slug: "best-board-games",
    title: "Best Board Games",
    h1: "Best Free Online Board Games",
    emoji: "🎲",
    metaTitle: "Best Free Online Board Games — Chess, Checkers, Reversi",
    metaDescription:
      "Play classic board games online free — Chess, Checkers, Connect Four, Reversi, Battleship. No download, no account needed.",
    intro: "Classic board games in your browser — play vs AI or pass-and-play with a friend.",
    longContent:
      "The best board games translate beautifully to the browser: rules stay the same, the clock disappears, and you can play one move and walk away. Chess, Checkers, Connect Four, Reversi, and Battleship are all here, all polished, all free. Many also work in 2-player mode on the same device.",
    filter: (g) => hasTag(g, ["board", "chess", "checkers", "strategy", "classic"]) && (hasTag(g, "board") || hasTag(g, "strategy")),
    related: [
      { label: "2 Player Games", href: "/2-player-games" },
      { label: "Chess Games", href: "/collections/best-chess-games" },
      { label: "Strategy Games", href: "/collections/best-strategy-games" },
    ],
  },
  {
    slug: "best-strategy-games",
    title: "Best Strategy Games",
    h1: "Best Free Online Strategy Games",
    emoji: "🧠",
    metaTitle: "Best Free Online Strategy Games — Browser No Download",
    metaDescription:
      "The best free strategy games online — chess, tower defense, board games, war games. Browser-based, no download, no sign-up.",
    intro: "Plan, build, and outwit — the best free strategy games playable instantly in your browser.",
    longContent:
      "Strategy games reward patience and clever planning. The browser-based picks here cover the full strategy spectrum: classic board games (Chess, Checkers, Reversi), tower defense, and turn-based combat. Most run perfectly on any device including Chromebooks, so they're great for school breaks.",
    filter: (g) => hasTag(g, ["strategy", "tower defense", "battle", "war"]) || hasTag(g, "chess"),
    sortBy: "rating",
    related: [
      { label: "Chess Games", href: "/collections/best-chess-games" },
      { label: "Board Games", href: "/collections/best-board-games" },
      { label: "Brain Games", href: "/brain-games" },
    ],
  },
  {
    slug: "best-word-games",
    title: "Best Word Games",
    h1: "Best Free Word Games Online",
    emoji: "📝",
    metaTitle: "Best Free Word Games Online — Wordle, Word Search, More",
    metaDescription:
      "The best free word games online — Wordle alternatives, word search, anagrams, and vocabulary puzzles. No download, no sign-up.",
    intro: "Wordle, word search, and vocabulary games — train your brain and learn new words for free.",
    longContent:
      "Word games are deceptively addictive. Wordle proved that a simple word-guessing puzzle can hook millions of players. This collection includes Wordle alternatives (unlimited rounds, adjustable difficulty), word search games, and anagram puzzles. All free, all instant, all in your browser.",
    filter: (g) => hasTag(g, ["word", "vocabulary", "spelling"]) || inTitle(g, ["word", "wordl"]),
    related: [
      { label: "Games Like Wordle", href: "/games-like-wordle" },
      { label: "Brain Games", href: "/brain-games" },
      { label: "Games for Adults", href: "/collections/games-for-adults" },
    ],
  },
  {
    slug: "best-math-games",
    title: "Best Math Games",
    h1: "Best Free Online Math Games",
    emoji: "🔢",
    metaTitle: "Best Free Math Games Online — Number Puzzles, No Download",
    metaDescription:
      "Free math games online — number puzzles, addition, multiplication, and logic challenges. Educational games for kids and adults. No download.",
    intro: "Number puzzles and math challenges that are actually fun — for kids and adults.",
    longContent:
      "Math games make arithmetic addictive. The trick is wrapping number operations in a puzzle format — 2048, Threes, Number Merge, and Sudoku all qualify as 'math games' even though they don't feel like homework. Use these to sharpen mental math or just to enjoy a satisfying number puzzle.",
    filter: (g) => hasTag(g, ["math", "number", "numbers", "logic"]) || inTitle(g, ["math", "number", "2048", "merge"]),
    related: [
      { label: "Brain Games", href: "/brain-games" },
      { label: "Puzzle Games", href: "/puzzle-games" },
      { label: "School Games", href: "/school-games" },
    ],
  },
  {
    slug: "best-physics-games",
    title: "Best Physics Games",
    h1: "Best Free Physics Games Online",
    emoji: "⚙️",
    metaTitle: "Best Free Physics Games Online — Browser No Download",
    metaDescription:
      "Free physics games online — ragdoll, balance, momentum, and physics puzzles. Realistic physics, no download, browser-based.",
    intro: "Ragdoll, balance, and momentum-based games where physics is the whole point.",
    longContent:
      "Physics games are the genre where the rules of motion ARE the gameplay. Ragdoll games, balance puzzles, momentum-based platformers — these games are satisfying precisely because they feel real. Browser HTML5 physics engines have come a long way; modern picks here rival what used to require Flash and Unity.",
    filter: (g) => hasTag(g, ["physics", "ragdoll", "balance", "momentum"]),
    related: [
      { label: "Puzzle Games", href: "/puzzle-games" },
      { label: "Casual Games", href: "/category/casual" },
      { label: "Skill Games", href: "/collections/best-skill-games" },
    ],
  },
  {
    slug: "best-tower-defense-games",
    title: "Best Tower Defense Games",
    h1: "Best Free Tower Defense Games Online",
    emoji: "🏰",
    metaTitle: "Best Free Tower Defense Games Online — No Download",
    metaDescription:
      "Free tower defense games online — place towers, defeat waves, upgrade your defenses. No download, browser-based instant play.",
    intro: "Place towers, defeat waves of enemies, upgrade your defenses — free in your browser.",
    longContent:
      "Tower defense is the genre that defined casual strategy gaming. Place defensive units along a path, defeat waves of enemies, earn money to upgrade and place more towers. Browser TD games are perfect for quick sessions or long strategic runs.",
    filter: (g) => hasTag(g, ["tower defense", "defense", "td"]) || inTitle(g, ["tower defense", "defense"]),
    related: [
      { label: "Strategy Games", href: "/collections/best-strategy-games" },
      { label: "Action Games", href: "/category/action" },
      { label: "Survival Games", href: "/collections/best-survival-games" },
    ],
  },
  {
    slug: "best-shooting-games",
    title: "Best Shooting Games",
    h1: "Best Free Shooting Games Online",
    emoji: "🔫",
    metaTitle: "Best Free Shooting Games Online — Browser FPS No Download",
    metaDescription:
      "Free shooting games online — aim, shoot, survive. Browser FPS and arcade shooters with no download or sign-up required.",
    intro: "Aim, shoot, survive — free shooting games playable instantly in your browser.",
    longContent:
      "Shooting games in the browser have come a long way. Modern WebGL-based shooters rival what consoles delivered a decade ago, and arcade-style shooters are perfect for quick sessions. All games here run in HTML5 with no plugins — they work on any modern browser and most can be played on mobile too.",
    filter: (g) => hasTag(g, ["shoot", "shooting", "fps", "gun"]) && !hasTag(g, ["kid", "toddler", "baby"]),
    related: [
      { label: "Action Games", href: "/category/action" },
      { label: "Zombie Games", href: "/collections/best-zombie-games" },
      { label: "Games for Teens", href: "/collections/games-for-teens" },
    ],
  },
  {
    slug: "best-platformer-games",
    title: "Best Platformer Games",
    h1: "Best Free Platformer Games Online",
    emoji: "🦘",
    metaTitle: "Best Free Platformer Games Online — Jump-And-Run",
    metaDescription:
      "Free platformer games online — jump, run, dodge, and climb your way through levels. Browser-based, no download required.",
    intro: "Jump, run, and dodge — the best platformer games playable in your browser.",
    longContent:
      "Platformers built the video game industry. From the original 2D side-scrollers to modern endless runners, the format remains genuinely fun. Browser platformers here cover both styles, all playable instantly.",
    filter: (g) => hasTag(g, ["platform", "platformer", "jumping", "jump", "running", "run"]),
    related: [
      { label: "Action Games", href: "/category/action" },
      { label: "Adventure Games", href: "/category/adventure" },
      { label: "Classic Games", href: "/classic-games" },
    ],
  },
  {
    slug: "best-arcade-games",
    title: "Best Arcade Games",
    h1: "Best Free Arcade Games Online",
    emoji: "🕹️",
    metaTitle: "Best Free Arcade Games Online — Retro Style, No Download",
    metaDescription:
      "Free arcade games online — Pac-Man, Snake, Tetris, Pong, and modern arcade hits. No download, instant browser play.",
    intro: "Classic and modern arcade games — instant gameplay, no download, no sign-up.",
    longContent:
      "Arcade games are defined by their pick-up-and-play simplicity. Quick rounds, escalating difficulty, high score chasing — the formula that built the gaming industry still works. Whether you want classic 80s-style arcades or modern reinterpretations, the browser is the perfect platform.",
    filter: (g) => hasTag(g, ["arcade", "classic", "retro"]),
    sortBy: "rating",
    related: [
      { label: "Classic Games", href: "/classic-games" },
      { label: "Action Games", href: "/category/action" },
      { label: "Skill Games", href: "/collections/best-skill-games" },
    ],
  },
  {
    slug: "best-zombie-games",
    title: "Best Zombie Games",
    h1: "Best Free Zombie Games Online",
    emoji: "🧟",
    metaTitle: "Best Free Zombie Games Online — Survival, No Download",
    metaDescription:
      "Free zombie games online — survival, shooting, defense, and zombie apocalypse games. Browser-based, no download.",
    intro: "Survive the zombie apocalypse — free zombie games in your browser.",
    longContent:
      "Zombies are the perfect video game enemies: endless, mindless, and morally uncomplicated to defeat. The picks here span every zombie subgenre — survival, shooter, tower defense, and apocalypse simulation. All free, all instant.",
    filter: (g) => hasTag(g, ["zombie"]) || inTitle(g, ["zombie"]),
    related: [
      { label: "Action Games", href: "/category/action" },
      { label: "Shooting Games", href: "/collections/best-shooting-games" },
      { label: "Survival Games", href: "/collections/best-survival-games" },
    ],
  },
  {
    slug: "best-ball-games",
    title: "Best Ball Games",
    h1: "Best Free Ball Games Online",
    emoji: "⚽",
    metaTitle: "Best Free Ball Games Online — Sports, Physics, Puzzles",
    metaDescription:
      "Free ball games online — physics-based, sports, and ball puzzle games. Roll, bounce, kick, and aim. No download, browser-based.",
    intro: "Roll, bounce, kick, aim — every kind of free ball game in your browser.",
    longContent:
      "Ball games span every genre: sports (soccer, basketball), physics puzzles (rolling balls through mazes), and arcade hits (pong, breakout). All these games share one thing: the satisfying physics of a ball moving through space.",
    filter: (g) => hasTag(g, ["ball", "bubble", "rolling"]) || inTitle(g, ["ball"]),
    related: [
      { label: "Sports Games", href: "/category/sports" },
      { label: "Physics Games", href: "/collections/best-physics-games" },
      { label: "Bubble Shooter Games", href: "/collections/best-bubble-shooter-games" },
    ],
  },
  {
    slug: "best-bubble-shooter-games",
    title: "Best Bubble Shooter Games",
    h1: "Best Free Bubble Shooter Games Online",
    emoji: "🫧",
    metaTitle: "Best Free Bubble Shooter Games — Pop Bubbles Online",
    metaDescription:
      "Free bubble shooter games online — pop matching bubbles, clear levels, beat high scores. No download, no sign-up.",
    intro: "The classic bubble-pop formula — match colors, clear the screen, repeat.",
    longContent:
      "Bubble shooters are pure comfort gaming. Aim, shoot, match three colors, watch them pop with that satisfying sound. The format is decades old and still hits perfectly. Great for breaks, great for waiting rooms, great on phones.",
    filter: (g) => hasTag(g, ["bubble", "bubble shooter"]) || inTitle(g, ["bubble"]),
    related: [
      { label: "Match 3 Games", href: "/collections/best-match-3-games" },
      { label: "Casual Games", href: "/category/casual" },
      { label: "Puzzle Games", href: "/puzzle-games" },
    ],
  },
  {
    slug: "best-match-3-games",
    title: "Best Match 3 Games",
    h1: "Best Free Match 3 Games Online",
    emoji: "💎",
    metaTitle: "Best Free Match 3 Games — Candy Crush Style Online",
    metaDescription:
      "Free Match 3 games online — line up matching gems, candies, jewels, and more. Candy Crush style, no download required.",
    intro: "Line up three or more — the formula that powers Candy Crush and a thousand other addictive games.",
    longContent:
      "Match 3 games are the most universally beloved casual game format. Match three or more identical items, watch them disappear, watch the chain reactions, watch your score climb. The browser versions here include candy, gem, fruit, and animal themes — all the variety, none of the in-app purchases.",
    filter: (g) => hasTag(g, ["match", "match 3", "matching", "candy"]) || inTitle(g, ["match", "candy", "merge"]),
    related: [
      { label: "Puzzle Games", href: "/puzzle-games" },
      { label: "Bubble Shooter", href: "/collections/best-bubble-shooter-games" },
      { label: "Casual Games", href: "/category/casual" },
    ],
  },
  {
    slug: "best-merge-games",
    title: "Best Merge Games",
    h1: "Best Free Merge Games Online",
    emoji: "➕",
    metaTitle: "Best Free Merge Games Online — Combine and Evolve",
    metaDescription:
      "Free merge games online — combine identical items to create stronger ones. 2048 style and beyond, no download.",
    intro: "Combine identical items to evolve them — the addictive formula of 2048 and beyond.",
    longContent:
      "Merge games started with Threes and exploded with 2048. The mechanic — combine two identical items to make a stronger one — is so simple it's almost hard to believe it works, but it does, infinitely. The picks here include 2048 itself plus dozens of merge variants in different themes.",
    filter: (g) => hasTag(g, ["merge", "combine", "evolution"]) || inTitle(g, ["merge", "2048"]),
    related: [
      { label: "Math Games", href: "/collections/best-math-games" },
      { label: "Puzzle Games", href: "/puzzle-games" },
      { label: "Idle Games", href: "/collections/best-idle-games" },
    ],
  },
  {
    slug: "best-sort-games",
    title: "Best Sort Games",
    h1: "Best Free Sort Games Online",
    emoji: "🧪",
    metaTitle: "Best Free Sort Games Online — Color and Object Sorting",
    metaDescription:
      "Free sort games online — sort colors, objects, balls, and water by category. Relaxing puzzle format, no download.",
    intro: "Water sort, ball sort, color sort — sorting puzzles are the most relaxing genre in gaming.",
    longContent:
      "Sort games exploded in popularity around 2020 with Water Sort Puzzle. The formula: pour, swap, or move items until each container holds only one type. It's organizational satisfaction in puzzle form, and it's deeply soothing.",
    filter: (g) => hasTag(g, ["sort", "sorting"]) || inTitle(g, ["sort"]),
    related: [
      { label: "Puzzle Games", href: "/puzzle-games" },
      { label: "Relaxing Games", href: "/collections/relaxing-games" },
      { label: "Stress Relief Games", href: "/collections/stress-relief-games" },
    ],
  },
  {
    slug: "best-tile-games",
    title: "Best Tile Games",
    h1: "Best Free Tile Games Online",
    emoji: "🟫",
    metaTitle: "Best Free Tile Games Online — Sliding, Matching, Mahjong",
    metaDescription:
      "Free tile games online — sliding tile puzzles, mahjong tile matching, tetris-style tile placement. No download.",
    intro: "Sliding tiles, matching tiles, placing tiles — every kind of tile-based puzzle.",
    longContent:
      "Tile games are the architectural genre of puzzles. From the 15-puzzle (sliding tiles) to Tetris (placing tiles) to Mahjong (matching tiles), the format is endlessly reinvented. The picks here cover all major tile-game subgenres.",
    filter: (g) => hasTag(g, ["tile", "tiles", "sliding", "mahjong", "tetris"]) || inTitle(g, ["tile", "tetris", "sliding"]),
    related: [
      { label: "Mahjong Games", href: "/collections/best-mahjong-games" },
      { label: "Tetris-Style Games", href: "/collections/best-tetris-games" },
      { label: "Puzzle Games", href: "/puzzle-games" },
    ],
  },
  {
    slug: "best-tetris-games",
    title: "Best Tetris Games",
    h1: "Best Free Tetris-Style Games Online",
    emoji: "🟦",
    metaTitle: "Best Free Tetris Games Online — Block Puzzles, No Download",
    metaDescription:
      "Free Tetris and Tetris-style block puzzle games online. Classic falling block puzzles, no download required.",
    intro: "The greatest puzzle game ever made, and the dozens of games it inspired.",
    longContent:
      "Tetris is mathematically and emotionally the perfect puzzle game. Falling blocks, line clearing, escalating speed — the formula is so good it spawned a hundred variants. This collection includes the classic plus modern reimaginings.",
    filter: (g) => hasTag(g, "tetris") || inTitle(g, ["tetris", "blockrain"]),
    related: [
      { label: "Tile Games", href: "/collections/best-tile-games" },
      { label: "Classic Games", href: "/classic-games" },
      { label: "Puzzle Games", href: "/puzzle-games" },
    ],
  },
  {
    slug: "best-snake-games",
    title: "Best Snake Games",
    h1: "Best Free Snake Games Online",
    emoji: "🐍",
    metaTitle: "Best Free Snake Games Online — Classic & Modern",
    metaDescription:
      "Free Snake games online — classic Snake, Slither.io-style, and snake puzzle variants. No download, browser-based.",
    intro: "The classic, the modern, and everything in between — Snake remains undefeated.",
    longContent:
      "Snake might be the most-played video game in history (it was pre-installed on every Nokia phone). The modern .io variants like Slither expanded the formula into massively multiplayer territory. This collection has both.",
    filter: (g) => hasTag(g, ["snake"]) || inTitle(g, ["snake"]),
    related: [
      { label: "Best IO Games", href: "/best-io-games" },
      { label: "Classic Games", href: "/classic-games" },
      { label: "Arcade Games", href: "/collections/best-arcade-games" },
    ],
  },
  {
    slug: "best-idle-games",
    title: "Best Idle Games",
    h1: "Best Free Idle Games Online",
    emoji: "💤",
    metaTitle: "Best Free Idle Games Online — Incremental, No Download",
    metaDescription:
      "Free idle and incremental games online — let progress happen while you do other things. Cookie clicker style, no download.",
    intro: "Games that play themselves while you do other things — the addictive idle/incremental genre.",
    longContent:
      "Idle games are paradoxical: they're more fun when you're not playing them. Set up your auto-clickers, your passive income sources, your upgrade trees — then come back hours later to watch the numbers climb. The genre is genuinely addictive and weirdly relaxing.",
    filter: (g) => hasTag(g, ["idle", "incremental", "clicker"]) || inTitle(g, ["idle", "click"]),
    related: [
      { label: "Clicker Games", href: "/clicker-games" },
      { label: "Casual Games", href: "/category/casual" },
      { label: "Games to Play at Work", href: "/collections/games-to-play-at-work" },
    ],
  },
  {
    slug: "best-survival-games",
    title: "Best Survival Games",
    h1: "Best Free Survival Games Online",
    emoji: "⛺",
    metaTitle: "Best Free Survival Games Online — Last as Long as Possible",
    metaDescription:
      "Free survival games online — gather resources, fight enemies, last as long as possible. No download, browser-based.",
    intro: "Gather, build, fight, survive — the best free survival games in your browser.",
    longContent:
      "Survival games tap into something primal: keep yourself alive as long as possible. Resource gathering, base building, enemy fighting, day/night cycles — the genre has matured even in the browser. These picks span everything from zombie survival to crafting-based wilderness games.",
    filter: (g) => hasTag(g, ["survival", "zombie"]),
    related: [
      { label: "Zombie Games", href: "/collections/best-zombie-games" },
      { label: "Action Games", href: "/category/action" },
      { label: "Adventure Games", href: "/category/adventure" },
    ],
  },
  {
    slug: "best-skill-games",
    title: "Best Skill Games",
    h1: "Best Free Skill Games Online",
    emoji: "🎯",
    metaTitle: "Best Free Skill Games Online — Test Your Reflexes",
    metaDescription:
      "Free skill games online — test your reflexes, precision, and timing. Arcade challenges with no download or sign-up.",
    intro: "Reflex tests, precision challenges, timing-based puzzles — pure skill games for pure satisfaction.",
    longContent:
      "Skill games are about you vs. the game's difficulty curve. No upgrades, no power-ups, no shortcuts — just your reaction time, your precision, your ability to learn the patterns. These are the games that get under your skin.",
    filter: (g) => hasTag(g, ["skill", "skills", "reflex"]),
    related: [
      { label: "Action Games", href: "/category/action" },
      { label: "Arcade Games", href: "/collections/best-arcade-games" },
      { label: "Classic Games", href: "/classic-games" },
    ],
  },

  // ─── BY SITUATION ──────────────────────────────────────────────
  {
    slug: "games-to-play-at-work",
    title: "Games to Play at Work",
    h1: "Best Games to Play at Work — Quick Breaks",
    emoji: "💼",
    metaTitle: "Best Games to Play at Work — Quick, Discreet, Free",
    metaDescription:
      "The best free games to play at work during quick breaks. Short sessions, no audio needed, won't get you in trouble. Browser-based.",
    intro: "Quick, quiet, work-friendly games for when you need a 2-minute brain reset.",
    longContent:
      "The best work-break games share three traits: they don't require sound, they don't take longer than 5 minutes, and they don't look obviously like gaming if someone walks past. Sudoku, Solitaire, Wordle, and 2048 all qualify. Stash this page for your next mental reset.",
    filter: (g) =>
      g.rating >= 4.0 &&
      hasTag(g, ["classic", "puzzle", "logic", "brain", "casual", "solitaire", "sudoku", "card", "word"]),
    related: [
      { label: "Games When Bored", href: "/games-to-play-when-bored" },
      { label: "Brain Games", href: "/brain-games" },
      { label: "Quick 5 Minute Games", href: "/collections/quick-5-minute-games" },
    ],
  },
  {
    slug: "quick-5-minute-games",
    title: "Quick 5 Minute Games",
    h1: "Best Quick 5-Minute Games Online",
    emoji: "⏱️",
    metaTitle: "Best Quick 5-Minute Games — Play Free Online",
    metaDescription:
      "Best free games that take only 5 minutes to play. Perfect for short breaks. No download, no sign-up.",
    intro: "Fast sessions for short breaks — every game on this list can be played start-to-finish in under 5 minutes.",
    longContent:
      "Sometimes you have 5 minutes and nothing to do. These games are picked specifically for the short-session format: clear win/lose state, fast restart, no save files to worry about. Open, play, close, get on with your day.",
    filter: (g) =>
      g.rating >= 4.0 &&
      hasTag(g, ["hypercasual", "arcade", "casual", "quick"]) &&
      !hasTag(g, ["idle", "incremental"]),
    sortBy: "rating",
    related: [
      { label: "Casual Games", href: "/category/casual" },
      { label: "Games When Bored", href: "/games-to-play-when-bored" },
      { label: "Games to Play at Work", href: "/collections/games-to-play-at-work" },
    ],
  },
  {
    slug: "relaxing-games",
    title: "Relaxing Games",
    h1: "Best Relaxing Games Online",
    emoji: "🧘",
    metaTitle: "Best Free Relaxing Games Online — Calm, No Stress",
    metaDescription:
      "Free relaxing games online — no time pressure, no fail states, just calm puzzle gameplay. Perfect for winding down.",
    intro: "Calm games for unwinding — no time pressure, no fail states, just satisfying gameplay.",
    longContent:
      "Some games are designed for the opposite of adrenaline. Sort games, coloring games, idle games, and slow-paced puzzles all qualify. These are the games to open after a stressful day — they're satisfying without being demanding.",
    filter: (g) =>
      hasTag(g, ["relax", "relaxing", "relaxation", "calm", "zen", "sort", "coloring"]) &&
      !hasTag(g, ["zombie", "fight", "battle"]),
    related: [
      { label: "Stress Relief Games", href: "/collections/stress-relief-games" },
      { label: "Sort Games", href: "/collections/best-sort-games" },
      { label: "Coloring Games", href: "/tag/coloring" },
    ],
  },
  {
    slug: "stress-relief-games",
    title: "Stress Relief Games",
    h1: "Best Stress Relief Games Online",
    emoji: "🫶",
    metaTitle: "Best Stress Relief Games Online — Anti-Stress Games Free",
    metaDescription:
      "Free stress relief games online — satisfying, anti-stress, calming gameplay. Pop bubbles, sort colors, draw, relax.",
    intro: "Anti-stress games — pop, sort, smash, scrub. Mindless and satisfying.",
    longContent:
      "Anti-stress games are a small but beloved genre: bubble wrap simulators, slime games, satisfaction-as-gameplay. The collection here is for those moments when you need to fidget with something on a screen.",
    filter: (g) => hasTag(g, ["antistress", "anti-stress", "relax", "stress"]) || inTitle(g, ["antistress", "stress", "relax"]),
    related: [
      { label: "Relaxing Games", href: "/collections/relaxing-games" },
      { label: "Sort Games", href: "/collections/best-sort-games" },
      { label: "Casual Games", href: "/category/casual" },
    ],
  },

  // ─── BY QUALITY / TIME ────────────────────────────────────────
  {
    slug: "top-rated-games",
    title: "Top Rated Games",
    h1: "Top Rated Free Online Games",
    emoji: "⭐",
    metaTitle: "Top Rated Free Online Games — Highest Quality Browser Games",
    metaDescription:
      "The highest-rated free online games on FreePlayArena. Browse the top-quality games chosen by player ratings. No download.",
    intro: "Our highest-rated games, ranked by player ratings.",
    longContent:
      "Quality varies wildly across browser games. These are the best of what we have: games with solid mechanics, polished visuals, and replay value. Sort by rating and pick anything above 4.3 — you won't be disappointed.",
    filter: (g) => g.rating >= 4.3,
    sortBy: "rating",
    limit: 80,
    related: [
      { label: "Most Played Games", href: "/collections/most-played-games" },
      { label: "Featured Games", href: "/games" },
      { label: "New Games", href: "/games" },
    ],
  },
  {
    slug: "most-played-games",
    title: "Most Played Games",
    h1: "Most Played Free Online Games",
    emoji: "🔥",
    metaTitle: "Most Played Free Online Games — Most Popular on Site",
    metaDescription:
      "The most-played free online games on FreePlayArena. Discover what other players are loving right now.",
    intro: "Games sorted by total plays — what everyone else is playing.",
    longContent:
      "Sometimes the wisdom of crowds gets it right. These are the most-played games on the site, ranked by total play count. If you don't know where to start, these are statistically safe bets.",
    filter: () => true,
    sortBy: "plays",
    limit: 80,
    related: [
      { label: "Top Rated Games", href: "/collections/top-rated-games" },
      { label: "All Games", href: "/games" },
      { label: "Game of the Day", href: "/game-of-the-day" },
    ],
  },
  {
    slug: "new-games",
    title: "New Games",
    h1: "Newest Free Online Games",
    emoji: "🆕",
    metaTitle: "Newest Free Online Games — Latest Additions",
    metaDescription:
      "The newest free online games added to FreePlayArena. Fresh games added regularly, all free, all browser-based.",
    intro: "The latest additions to our library — fresh games added regularly.",
    longContent:
      "Every week we add new games sourced from open-source developers, indie creators, and partner platforms. This page shows the most recently added titles.",
    filter: () => true,
    sortBy: "newest",
    limit: 40,
    related: [
      { label: "All Games", href: "/games" },
      { label: "Top Rated", href: "/collections/top-rated-games" },
      { label: "Most Played", href: "/collections/most-played-games" },
    ],
  },
  // ─── GENRES + "GAMES LIKE" ───
  {
    slug: "car-games",
    title: "Car Games",
    h1: "Free Car Games Online",
    emoji: "🚗",
    group: "By Genre",
    metaTitle: "Free Car Games Online — Driving, Racing & Parking",
    metaDescription: "Play free car games online — racing, driving, drifting, parking, and stunt games. No download, no sign-up, runs in any browser.",
    intro: "Racing, driving, drifting, parking, and stunts — every kind of car game, free in your browser.",
    longContent: "Car games are one of the most-searched genres in browser gaming, and for good reason: they range from relaxed parking puzzles to full-throttle highway racers. This page collects every car-based game in our library, from realistic driving simulators to arcade stunt games. Most support keyboard arrows or WASD on desktop and on-screen controls on mobile. If you want pure speed, start with the racing picks; if you want something calmer, the parking and driving-school games reward precision over pace.",
    filter: (g) => hasWord(g, ["car","cars","driving","drive"]),
    sortBy: "plays",
    related: [
      { label: "Racing Games", href: "/category/racing" },
      { label: "Drift Games", href: "/collections/drift-games" },
      { label: "Parking Games", href: "/collections/parking-games" },
    ],
  },
  {
    slug: "drift-games",
    title: "Drift Games",
    h1: "Free Drift Games Online",
    emoji: "🏁",
    group: "By Genre",
    metaTitle: "Free Drift Games Online — Drift Cars in Your Browser",
    metaDescription: "Free drift games online — slide around corners, chain drifts, and earn points. Browser drift racing with no download.",
    intro: "Slide sideways, chain combos, and master the handbrake — free drift games.",
    longContent: "Drifting is its own skill: you trade grip for style, and every corner is a chance to score. These drift games reward throttle control and timing more than raw speed. Expect point multipliers for long, clean slides, and penalties for touching walls. Start slow, learn where each car breaks traction, and build up to linking corners together.",
    filter: (g) => hasWord(g, ["drift","drifting"]),
    sortBy: "plays",
    related: [
      { label: "Car Games", href: "/collections/car-games" },
      { label: "Racing Games", href: "/category/racing" },
      { label: "Skill Games", href: "/collections/best-skill-games" },
    ],
  },
  {
    slug: "parking-games",
    title: "Parking Games",
    h1: "Free Parking Games Online",
    emoji: "🅿️",
    group: "By Genre",
    metaTitle: "Free Parking Games Online — Car Parking Puzzles",
    metaDescription: "Free parking games online — park cars, trucks, and buses into tight spots without crashing. No download, browser-based.",
    intro: "Tight spots, tricky angles, no scratches allowed — free car parking games.",
    longContent: "Parking games turn a daily chore into a precision puzzle. Each level asks you to guide a vehicle into a marked space without hitting barriers, other cars, or cones. They are slower and calmer than racing games, which makes them a favorite for short breaks and for younger players learning steering. Use small taps instead of holding keys down, and watch the camera angle before you commit.",
    filter: (g) => hasWord(g, ["parking","park"]),
    sortBy: "plays",
    related: [
      { label: "Car Games", href: "/collections/car-games" },
      { label: "Bus Games", href: "/collections/bus-games" },
      { label: "Truck Games", href: "/collections/truck-games" },
    ],
  },
  {
    slug: "bus-games",
    title: "Bus Games",
    h1: "Free Bus Games Online",
    emoji: "🚌",
    group: "By Genre",
    metaTitle: "Free Bus Games Online — Bus Driving Simulators",
    metaDescription: "Free bus games online — drive city buses, pick up passengers, and follow routes. Bus simulator games with no download.",
    intro: "Pick up passengers, follow the route, stay on schedule — free bus driving games.",
    longContent: "Bus games are driving simulators with a job to do: stop at the right places, keep passengers happy, and avoid traffic. They suit players who like methodical, goal-based driving more than pure racing. Watch your turning radius — buses are long — and brake early for stops.",
    filter: (g) => hasWord(g, ["bus","buses"]),
    sortBy: "plays",
    related: [
      { label: "Car Games", href: "/collections/car-games" },
      { label: "Truck Games", href: "/collections/truck-games" },
      { label: "Parking Games", href: "/collections/parking-games" },
    ],
  },
  {
    slug: "truck-games",
    title: "Truck Games",
    h1: "Free Truck Games Online",
    emoji: "🚚",
    group: "By Genre",
    metaTitle: "Free Truck Games Online — Truck Driving & Delivery",
    metaDescription: "Free truck games online — haul cargo, drive monster trucks, and deliver loads. Browser truck simulators, no download.",
    intro: "Haul cargo, crush obstacles, and deliver on time — free truck games.",
    longContent: "Truck games come in two flavors: heavy-haul simulators where you balance cargo on rough roads, and monster-truck games where the goal is to flatten everything in your path. Both reward patience with the throttle. On delivery levels, slow down on hills so your load doesn't slide off.",
    filter: (g) => hasWord(g, ["truck","trucks","lorry"]),
    sortBy: "plays",
    related: [
      { label: "Car Games", href: "/collections/car-games" },
      { label: "Bus Games", href: "/collections/bus-games" },
      { label: "Racing Games", href: "/category/racing" },
    ],
  },
  {
    slug: "bike-games",
    title: "Bike & Motorcycle Games",
    h1: "Free Bike & Motorcycle Games Online",
    emoji: "🏍️",
    group: "By Genre",
    metaTitle: "Free Bike & Motorcycle Games Online — Stunts & Racing",
    metaDescription: "Free bike and motorcycle games online — dirt bike stunts, moto racing, and BMX tricks. No download, play instantly.",
    intro: "Wheelies, flips, and dirt tracks — free bike and motorcycle games.",
    longContent: "Bike games are physics games in disguise. Leaning forward and back changes how you land, and landing badly ends the run. The motorcycle and BMX games here range from trick-focused stunt parks to straight-up race tracks. Learn to land on both wheels before you try flips.",
    filter: (g) => hasWord(g, ["bike","bikes","motorbike","motorcycle","moto","bmx"]),
    sortBy: "plays",
    related: [
      { label: "Racing Games", href: "/category/racing" },
      { label: "Car Games", href: "/collections/car-games" },
      { label: "Physics Games", href: "/collections/best-physics-games" },
    ],
  },
  {
    slug: "plane-games",
    title: "Plane & Flying Games",
    h1: "Free Plane Games Online",
    emoji: "✈️",
    group: "By Genre",
    metaTitle: "Free Plane Games Online — Flying & Flight Games",
    metaDescription: "Free plane and flying games online — pilot jets, helicopters, and aircraft. Dogfights and flight games with no download.",
    intro: "Take off, dodge, and dogfight — free flying games in your browser.",
    longContent: "Flying games give you a third dimension to worry about. Some are arcade dogfighters where you chase down enemy planes; others are gentler flight games about landing safely or threading through obstacles. Small, steady control inputs work better than big swerves.",
    filter: (g) => hasWord(g, ["plane","planes","airplane","jet","flight","pilot","helicopter"]),
    sortBy: "plays",
    related: [
      { label: "Action Games", href: "/category/action" },
      { label: "Space Games", href: "/collections/space-games" },
      { label: "Shooting Games", href: "/collections/best-shooting-games" },
    ],
  },
  {
    slug: "running-games",
    title: "Running Games",
    h1: "Free Running Games Online",
    emoji: "🏃",
    group: "By Genre",
    metaTitle: "Free Running Games Online — Endless Runners",
    metaDescription: "Free running games online — endless runners, obstacle dashes, and parkour games. No download, play on any device.",
    intro: "Dodge, jump, slide, repeat — free endless runners and obstacle games.",
    longContent: "Running games are built on one loop: keep moving and react faster than the game speeds up. Most use just a few inputs — jump, slide, switch lanes — so they work well on phones. Runs get harder the longer you survive, which is what makes one more try so tempting. Watch a little further ahead than feels natural; that's where the next obstacle is coming from.",
    filter: (g) => hasWord(g, ["run","runner","running","rush","dash"]),
    sortBy: "plays",
    related: [
      { label: "Games Like Subway Surfers", href: "/collections/games-like-subway-surfers" },
      { label: "Games Like Slope", href: "/collections/games-like-slope" },
      { label: "Platformer Games", href: "/collections/best-platformer-games" },
    ],
  },
  {
    slug: "3d-games",
    title: "3D Games",
    h1: "Free 3D Games Online",
    emoji: "🧊",
    group: "By Genre",
    metaTitle: "Free 3D Games Online — Play 3D Browser Games",
    metaDescription: "Free 3D games online — racing, shooting, adventure, and puzzles in full 3D. WebGL browser games, no download.",
    intro: "Full 3D worlds running right in your browser — no install needed.",
    longContent: "Browsers can now run real 3D games through WebGL, with no plugin and no download. This collection gathers every 3D title in our library across all genres: driving, shooting, platforming, and puzzles. On older laptops, close other tabs first — 3D games use more of your graphics card than 2D ones.",
    filter: (g) => hasWord(g, ["3d"]),
    sortBy: "plays",
    related: [
      { label: "Car Games", href: "/collections/car-games" },
      { label: "Action Games", href: "/category/action" },
      { label: "Shooting Games", href: "/collections/best-shooting-games" },
    ],
  },
  {
    slug: "fighting-games",
    title: "Fighting Games",
    h1: "Free Fighting Games Online",
    emoji: "🥊",
    group: "By Genre",
    metaTitle: "Free Fighting Games Online — Brawlers & Boxing",
    metaDescription: "Free fighting games online — boxing, brawlers, martial arts, and stickman fights. No download, play instantly.",
    intro: "Punch, kick, block, and combo — free fighting games.",
    longContent: "Fighting games reward timing over button-mashing. Learn when your opponent is open, block their big attacks, and punish mistakes. The picks here include boxing, brawlers, and arcade fighters that you can play against the computer.",
    filter: (g) => hasWord(g, ["fight","fighting","fighter","boxing","brawl","punch","kick"]),
    sortBy: "plays",
    related: [
      { label: "Stickman Games", href: "/collections/stickman-games" },
      { label: "Action Games", href: "/category/action" },
      { label: "Ninja & Sword Games", href: "/collections/ninja-games" },
    ],
  },
  {
    slug: "stickman-games",
    title: "Stickman Games",
    h1: "Free Stickman Games Online",
    emoji: "🕴️",
    group: "By Genre",
    metaTitle: "Free Stickman Games Online — Fights, Ragdolls & Parkour",
    metaDescription: "Free stickman games online — stick figure fights, ragdoll physics, and parkour. No download, browser-based.",
    intro: "Simple stick figures, surprisingly deep action — free stickman games.",
    longContent: "Stickman games prove you don't need detailed graphics for great gameplay. Stick figures fight, swing, and tumble with exaggerated physics that's half the fun. Expect fighting games, archery duels, and parkour challenges.",
    filter: (g) => hasWord(g, ["stickman","stick"]),
    sortBy: "plays",
    related: [
      { label: "Fighting Games", href: "/collections/fighting-games" },
      { label: "Physics Games", href: "/collections/best-physics-games" },
      { label: "Action Games", href: "/category/action" },
    ],
  },
  {
    slug: "ninja-games",
    title: "Ninja & Sword Games",
    h1: "Free Ninja Games Online",
    emoji: "🥷",
    group: "By Genre",
    metaTitle: "Free Ninja Games Online — Sword & Samurai Games",
    metaDescription: "Free ninja and sword games online — slash enemies, dodge traps, and master the blade. No download required.",
    intro: "Slice, dash, and vanish — free ninja, samurai, and sword games.",
    longContent: "Ninja games mix speed with precision: dash through levels, time your strikes, and avoid getting hit. Sword games here range from slicing arcade games to action platformers.",
    filter: (g) => hasWord(g, ["ninja","samurai","sword","katana","blade"]),
    sortBy: "plays",
    related: [
      { label: "Fighting Games", href: "/collections/fighting-games" },
      { label: "Platformer Games", href: "/collections/best-platformer-games" },
      { label: "Action Games", href: "/category/action" },
    ],
  },
  {
    slug: "war-games",
    title: "War Games",
    h1: "Free War Games Online",
    emoji: "🪖",
    group: "By Genre",
    metaTitle: "Free War Games Online — Army, Tank & Battle Games",
    metaDescription: "Free war games online — command armies, drive tanks, and fight battles. Strategy and action war games, no download.",
    intro: "Tanks, soldiers, and full-scale battles — free war games.",
    longContent: "War games cover both strategy, where you deploy units and manage resources, and action, where you are on the front line yourself. This page collects both. Strategy players should read the unit types early; action players should use cover.",
    filter: (g) => hasWord(g, ["war","army","soldier","military","tank","battle"]),
    sortBy: "plays",
    related: [
      { label: "Strategy Games", href: "/collections/best-strategy-games" },
      { label: "Shooting Games", href: "/collections/best-shooting-games" },
      { label: "Tower Defense Games", href: "/collections/best-tower-defense-games" },
    ],
  },
  {
    slug: "space-games",
    title: "Space Games",
    h1: "Free Space Games Online",
    emoji: "🚀",
    group: "By Genre",
    metaTitle: "Free Space Games Online — Shooters & Exploration",
    metaDescription: "Free space games online — alien shooters, rocket flights, and galaxy exploration. No download, browser-based.",
    intro: "Aliens, asteroids, and far-off planets — free space games.",
    longContent: "Space games range from classic shoot-em-ups against alien waves to calmer exploration and rocket-launch games. They are some of the oldest video game themes for a reason: an endless starfield makes a great backdrop for both action and discovery.",
    filter: (g) => hasWord(g, ["space","galaxy","alien","planet","rocket","astronaut"]),
    sortBy: "plays",
    related: [
      { label: "Shooting Games", href: "/collections/best-shooting-games" },
      { label: "Plane Games", href: "/collections/plane-games" },
      { label: "Arcade Games", href: "/collections/best-arcade-games" },
    ],
  },
  {
    slug: "monster-games",
    title: "Monster Games",
    h1: "Free Monster Games Online",
    emoji: "👹",
    group: "By Genre",
    metaTitle: "Free Monster Games Online — Fight & Collect Monsters",
    metaDescription: "Free monster games online — battle, collect, or escape from monsters. Browser monster games with no download.",
    intro: "Fight them, collect them, or run from them — free monster games.",
    longContent: "Monster games come in every genre: collect-and-evolve creature games, monster-fighting action, and escape games where the monster is chasing you. A mix of cute and creepy, with something for every age.",
    filter: (g) => hasWord(g, ["monster","monsters","creature","beast"]),
    sortBy: "plays",
    related: [
      { label: "Zombie Games", href: "/collections/best-zombie-games" },
      { label: "Escape Games", href: "/collections/escape-games" },
      { label: "Action Games", href: "/category/action" },
    ],
  },
  {
    slug: "escape-games",
    title: "Escape Games",
    h1: "Free Escape Games Online",
    emoji: "🚪",
    group: "By Genre",
    metaTitle: "Free Escape Games Online — Escape Room & Breakout",
    metaDescription: "Free escape games online — break out of rooms, prisons, and traps. Escape room puzzles and chase games, no download.",
    intro: "Find the clues, solve the locks, get out — free escape games.",
    longContent: "Escape games challenge you to get out of somewhere you are trapped. Some are slow puzzle rooms where you search for hidden items and codes; others are fast chase games where something is right behind you. In puzzle escapes, click everything — the answer is usually hiding in plain sight.",
    filter: (g) => hasWord(g, ["escape","prison","jail","rescue"]),
    sortBy: "plays",
    related: [
      { label: "Puzzle Games", href: "/puzzle-games" },
      { label: "Brain Games", href: "/brain-games" },
      { label: "Monster Games", href: "/collections/monster-games" },
    ],
  },
  {
    slug: "block-games",
    title: "Block Games",
    h1: "Free Block Games Online",
    emoji: "🧱",
    group: "By Genre",
    metaTitle: "Free Block Games Online — Blocky Puzzles & Crafting",
    metaDescription: "Free block games online — block puzzles, blocky building games, and cube-world adventures. No download.",
    intro: "Blocky worlds, block puzzles, and cube-crafting — free block games.",
    longContent: "Block games split into two camps: block puzzles, where you fit pieces into a grid and clear lines, and blocky-world games inspired by voxel crafting. Both are here. Puzzle fans should check out the Tetris collection too.",
    filter: (g) => hasWord(g, ["block","blocks","blocky","cube","voxel","craft"]),
    sortBy: "plays",
    related: [
      { label: "Games Like Minecraft", href: "/collections/games-like-minecraft" },
      { label: "Tetris Games", href: "/collections/best-tetris-games" },
      { label: "Puzzle Games", href: "/puzzle-games" },
    ],
  },
  {
    slug: "obby-games",
    title: "Obby Games",
    h1: "Free Obby Games Online",
    emoji: "🟥",
    group: "By Genre",
    metaTitle: "Free Obby Games Online — Obstacle Course Games",
    metaDescription: "Free obby games online — jump through obstacle courses, avoid lava, and reach the finish. No download, no account.",
    intro: "Jump, climb, don't touch the lava — free obby obstacle courses.",
    longContent: "An obby is an obstacle course game: run, jump, and climb through a course of platforms and traps to reach the end. The format was popularized by user-made games on Roblox, and browser versions bring the same feeling with no account needed. Precise jumps beat fast ones.",
    filter: (g) => hasWord(g, ["obby","obbies","roblox","parkour"]),
    sortBy: "plays",
    related: [
      { label: "Games Like Roblox", href: "/collections/games-like-roblox" },
      { label: "Platformer Games", href: "/collections/best-platformer-games" },
      { label: "Running Games", href: "/collections/running-games" },
    ],
  },
  {
    slug: "soccer-games",
    title: "Soccer & Football Games",
    h1: "Free Soccer Games Online",
    emoji: "⚽",
    group: "By Genre",
    metaTitle: "Free Soccer Games Online — Football Games, No Download",
    metaDescription: "Free soccer and football games online — penalty shootouts, free kicks, and full matches. No download, play instantly.",
    intro: "Penalties, free kicks, and full matches — free soccer games.",
    longContent: "Soccer games are the most popular sports games in the world. The picks here include quick penalty and free-kick challenges you can finish in a minute, plus longer match games. Aim for the corners and add a little curve.",
    filter: (g) => hasWord(g, ["soccer","football","goal","penalty","futbol"]),
    sortBy: "plays",
    related: [
      { label: "Sports Games", href: "/category/sports" },
      { label: "Ball Games", href: "/collections/best-ball-games" },
      { label: "Games for Boys", href: "/collections/games-for-boys" },
    ],
  },
  {
    slug: "multiplayer-games",
    title: "Multiplayer Games",
    h1: "Free Multiplayer Games Online",
    emoji: "🌐",
    group: "By Genre",
    metaTitle: "Free Multiplayer Games Online — Play With Others",
    metaDescription: "Free multiplayer browser games — compete with other players online. No download, no account needed.",
    intro: "Play against real people — free multiplayer browser games.",
    longContent: "Multiplayer browser games connect you with other players in real time with nothing to install. For local two-player games on one screen, see our 2 Player Games page instead.",
    filter: (g) => hasWord(g, ["multiplayer","pvp"]),
    sortBy: "plays",
    related: [
      { label: "2 Player Games", href: "/2-player-games" },
      { label: "IO Games", href: "/best-io-games" },
      { label: "Action Games", href: "/category/action" },
    ],
  },
  {
    slug: "dress-up-games",
    title: "Dress Up Games",
    h1: "Free Dress Up Games Online",
    emoji: "👗",
    group: "By Genre",
    metaTitle: "Free Dress Up Games Online — Fashion & Makeover",
    metaDescription: "Free dress up games online — fashion, makeovers, and outfit styling. No download, play instantly.",
    intro: "Style outfits, try makeovers, and design looks — free dress up games.",
    longContent: "Dress up games are creative sandboxes: pick clothes, hair, and accessories to put together a look. There's no failing — just experimenting. Some add challenges, like matching a theme or a client's request.",
    filter: (g) => hasWord(g, ["dress","fashion","makeup","outfit","style","makeover"]),
    sortBy: "plays",
    related: [
      { label: "Games for Girls", href: "/collections/games-for-girls" },
      { label: "Coloring Games", href: "/tag/coloring" },
      { label: "Casual Games", href: "/category/casual" },
    ],
  },
  {
    slug: "fishing-games",
    title: "Fish & Fishing Games",
    h1: "Free Fish Games Online",
    emoji: "🐟",
    group: "By Genre",
    metaTitle: "Free Fish Games Online — Fishing & Ocean Games",
    metaDescription: "Free fish and fishing games online — catch fish, grow sea creatures, and explore the ocean. No download.",
    intro: "Cast a line, eat smaller fish, explore the deep — free ocean games.",
    longContent: "Fish games include relaxing fishing games, where timing your reel is everything, and grow-and-eat games, where you start small and work your way up the food chain. Calm or competitive — the ocean has both.",
    filter: (g) => hasWord(g, ["fish","fishing","shark","ocean","sea","aquarium"]),
    sortBy: "plays",
    related: [
      { label: "Animal Games", href: "/tag/animal" },
      { label: "Relaxing Games", href: "/collections/relaxing-games" },
      { label: "Casual Games", href: "/category/casual" },
    ],
  },
  {
    slug: "pixel-games",
    title: "Pixel Art Games",
    h1: "Free Pixel Art Games Online",
    emoji: "🕹️",
    group: "By Genre",
    metaTitle: "Free Pixel Art Games Online — Retro 8-Bit Games",
    metaDescription: "Free pixel art games online — retro 8-bit and 16-bit style browser games. No download, instant play.",
    intro: "Chunky pixels and retro charm — free pixel art games.",
    longContent: "Pixel art games use the look of 8-bit and 16-bit consoles, often with modern design underneath. Expect tight platformers, arcade shooters, and puzzle games with a nostalgic feel.",
    filter: (g) => hasWord(g, ["pixel","8bit","retro"]),
    sortBy: "plays",
    related: [
      { label: "Classic Games", href: "/classic-games" },
      { label: "Arcade Games", href: "/collections/best-arcade-games" },
      { label: "Platformer Games", href: "/collections/best-platformer-games" },
    ],
  },
  {
    slug: "simulation-games",
    title: "City & Simulation Games",
    h1: "Free Simulation Games Online",
    emoji: "🏙️",
    group: "By Genre",
    metaTitle: "Free Simulation Games Online — City, Farm & Tycoon",
    metaDescription: "Free city building, farming, and simulation games online — build, manage, and grow. No download required.",
    intro: "Build a city, run a farm, grow a business — free simulation games.",
    longContent: "Simulation games hand you a system to run: a city, a farm, a shop, or a business. Progress comes from smart upgrades and planning rather than reflexes. A good fit for longer, relaxed sessions.",
    filter: (g) => hasWord(g, ["city","town","farm","build","builder","tycoon","simulator"]),
    sortBy: "plays",
    related: [
      { label: "Idle Games", href: "/collections/best-idle-games" },
      { label: "Strategy Games", href: "/collections/best-strategy-games" },
      { label: "Relaxing Games", href: "/collections/relaxing-games" },
    ],
  },
  {
    slug: "games-like-slope",
    title: "Games Like Slope",
    h1: "Games Like Slope",
    emoji: "🟢",
    group: "Games Like…",
    metaTitle: "Games Like Slope — Free Rolling Ball & Speed Games",
    metaDescription: "Love Slope? Play free games like Slope — fast rolling-ball runners, neon tracks, and reflex games. No download.",
    intro: "Fast, neon, and unforgiving — free games with the same rolling-ball rush as Slope.",
    longContent: "Slope became a school-break classic: steer a ball down an endless neon track that keeps getting faster. The games here share that feel — speed, simple left/right controls, and instant restarts. They are not Slope itself, but if you like it, these scratch the same itch.",
    filter: (g) => hasWord(g, ["slope","neon","rolling","roll"]),
    sortBy: "plays",
    related: [
      { label: "Running Games", href: "/collections/running-games" },
      { label: "Ball Games", href: "/collections/best-ball-games" },
      { label: "Unblocked Games", href: "/unblocked-games" },
    ],
  },
  {
    slug: "games-like-subway-surfers",
    title: "Games Like Subway Surfers",
    h1: "Games Like Subway Surfers",
    emoji: "🛹",
    group: "Games Like…",
    metaTitle: "Games Like Subway Surfers — Free Endless Runners",
    metaDescription: "Love Subway Surfers? Play free endless runner games like it — switch lanes, jump, slide, and collect coins. No download.",
    intro: "Switch lanes, dodge trains, grab coins — free endless runners like Subway Surfers.",
    longContent: "Subway Surfers defined the three-lane endless runner. The games collected here use the same core moves — jump, slide, switch lanes — with different themes and twists. All run in your browser with no app download.",
    filter: (g) => hasWord(g, ["subway","surfer","runner","rush"]),
    sortBy: "plays",
    related: [
      { label: "Running Games", href: "/collections/running-games" },
      { label: "Games Like Slope", href: "/collections/games-like-slope" },
      { label: "Platformer Games", href: "/collections/best-platformer-games" },
    ],
  },
  {
    slug: "games-like-geometry-dash",
    title: "Games Like Geometry Dash",
    h1: "Games Like Geometry Dash",
    emoji: "🔷",
    group: "Games Like…",
    metaTitle: "Games Like Geometry Dash — Free Rhythm Jump Games",
    metaDescription: "Love Geometry Dash? Play free games like it — one-tap rhythm jumpers, neon cubes, and brutal timing challenges.",
    intro: "One tap, perfect timing, endless retries — free games like Geometry Dash.",
    longContent: "Geometry Dash is all about rhythm: a cube that auto-runs, spikes everywhere, and a single jump button. These games share that tap-to-jump, die-and-retry loop. Expect to fail a lot, and to get noticeably better each attempt.",
    filter: (g) => hasWord(g, ["geometry","dash","rhythm","cube"]),
    sortBy: "plays",
    related: [
      { label: "Skill Games", href: "/collections/best-skill-games" },
      { label: "Platformer Games", href: "/collections/best-platformer-games" },
      { label: "Running Games", href: "/collections/running-games" },
    ],
  },
  {
    slug: "games-like-minecraft",
    title: "Games Like Minecraft",
    h1: "Games Like Minecraft",
    emoji: "⛏️",
    group: "Games Like…",
    metaTitle: "Games Like Minecraft — Free Blocky Crafting Games",
    metaDescription: "Love Minecraft? Play free browser games like it — blocky worlds, crafting, mining, and building. No download.",
    intro: "Blocky worlds, mining, and crafting — free browser games with a Minecraft feel.",
    longContent: "Minecraft made blocky worlds iconic. The games here borrow its look or its ideas — mining, building, and survival in cube-shaped worlds — and run in your browser without a purchase. They are smaller in scope, but great for a quick blocky fix.",
    filter: (g) => hasWord(g, ["minecraft","craft","blocky","voxel","mine","mining"]),
    sortBy: "plays",
    related: [
      { label: "Block Games", href: "/collections/block-games" },
      { label: "Games Like Roblox", href: "/collections/games-like-roblox" },
      { label: "Survival Games", href: "/collections/best-survival-games" },
    ],
  },
  {
    slug: "games-like-roblox",
    title: "Games Like Roblox",
    h1: "Games Like Roblox",
    emoji: "🧍",
    group: "Games Like…",
    metaTitle: "Games Like Roblox — Free Obby & Blocky Games",
    metaDescription: "Love Roblox? Play free browser games like it — obbies, blocky characters, and mini-game worlds. No account needed.",
    intro: "Obbies, blocky avatars, and mini-game chaos — free games with a Roblox vibe.",
    longContent: "Roblox is a platform of user-made games, and many of its most popular formats — obstacle courses, tycoons, steal-a-thing games — have browser versions. These games are not Roblox, but they capture the same energy without needing an account.",
    filter: (g) => hasWord(g, ["roblox","obby","blox","noob"]),
    sortBy: "plays",
    related: [
      { label: "Obby Games", href: "/collections/obby-games" },
      { label: "Games Like Minecraft", href: "/collections/games-like-minecraft" },
      { label: "Games for Kids", href: "/free-games-for-kids" },
    ],
  },
  {
    slug: "games-like-candy-crush",
    title: "Games Like Candy Crush",
    h1: "Games Like Candy Crush",
    emoji: "🍬",
    group: "Games Like…",
    metaTitle: "Games Like Candy Crush — Free Match 3 Games",
    metaDescription: "Love Candy Crush? Play free match 3 games like it — candies, gems, and combos. No download, no in-app purchases.",
    intro: "Swap, match three, chain combos — free games like Candy Crush.",
    longContent: "Candy Crush turned match-3 into a global habit. The games here use the same swap-and-match core with candies, jewels, and other themes. No lives timer, no in-app purchases — just play.",
    filter: (g) => hasWord(g, ["candy","match","jewel","gem","crush"]),
    sortBy: "plays",
    related: [
      { label: "Match 3 Games", href: "/collections/best-match-3-games" },
      { label: "Bubble Shooter Games", href: "/collections/best-bubble-shooter-games" },
      { label: "Puzzle Games", href: "/puzzle-games" },
    ],
  },
  {
    slug: "games-like-flappy-bird",
    title: "Games Like Flappy Bird",
    h1: "Games Like Flappy Bird",
    emoji: "🐦",
    group: "Games Like…",
    metaTitle: "Games Like Flappy Bird — Free Tap-to-Fly Games",
    metaDescription: "Love Flappy Bird? Play free games like it — one-tap flying, narrow gaps, and high-score chasing. No download.",
    intro: "Tap to flap, squeeze through gaps, beat your best — free games like Flappy Bird.",
    longContent: "Flappy Bird proved a one-button game could be maddeningly addictive. These games share its tap-to-fly control and instant-restart loop. Short taps give you more control than long ones.",
    filter: (g) => hasWord(g, ["flappy","flappybird","bird"]),
    sortBy: "plays",
    related: [
      { label: "Skill Games", href: "/collections/best-skill-games" },
      { label: "Quick 5 Minute Games", href: "/collections/quick-5-minute-games" },
      { label: "Arcade Games", href: "/collections/best-arcade-games" },
    ],
  },
  {
    slug: "games-like-agar-io",
    title: "Games Like Agar.io",
    h1: "Games Like Agar.io",
    emoji: "🔵",
    group: "Games Like…",
    metaTitle: "Games Like Agar.io — Free Eat & Grow Games",
    metaDescription: "Love Agar.io? Play free eat-and-grow games like it — absorb smaller players, avoid bigger ones. No download.",
    intro: "Eat smaller things, avoid bigger ones, grow — free games like Agar.io.",
    longContent: "Agar.io started the eat-and-grow .io genre. The games here use the same rule — absorb anything smaller than you, run from anything bigger — in cells, fish, snakes, and more.",
    filter: (g) => hasWord(g, ["io","eat","grow","cell","hungry","snake"]),
    sortBy: "plays",
    related: [
      { label: "IO Games", href: "/best-io-games" },
      { label: "Snake Games", href: "/collections/best-snake-games" },
      { label: "Fish Games", href: "/collections/fishing-games" },
    ],
  },
];

export function getCollectionBySlug(slug: string): CollectionTopic | undefined {
  return COLLECTION_TOPICS.find((t) => t.slug === slug);
}

export function getAllCollectionSlugs(): string[] {
  return COLLECTION_TOPICS.map((t) => t.slug);
}

/** Filter and sort games for a collection */
export function getGamesForCollection(topic: CollectionTopic, allGames: Game[]): Game[] {
  let games: Game[];

  if (topic.curatedSlugs && topic.curatedSlugs.length > 0) {
    // Start with explicit curated list, then fill with filtered games
    const curated = topic.curatedSlugs
      .map((s) => allGames.find((g) => g.slug === s))
      .filter(Boolean) as Game[];
    const curatedSet = new Set(curated.map((g) => g.slug));
    const filtered = topic.filter
      ? allGames.filter((g) => !curatedSet.has(g.slug) && topic.filter!(g))
      : [];
    games = [...curated, ...filtered];
  } else {
    games = topic.filter ? allGames.filter(topic.filter) : [...allGames];
  }

  // Sort (games.json is append-only, so later entries are newer)
  const sortKey = topic.sortBy ?? "rating";
  if (sortKey === "newest") {
    games.reverse();
  } else {
    games.sort((a, b) => (sortKey === "plays" ? b.plays - a.plays : b.rating - a.rating));
  }

  // Limit
  const limit = topic.limit ?? 60;
  return games.slice(0, limit);
}
