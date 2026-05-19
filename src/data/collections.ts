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
  sortBy?: "rating" | "plays";
  // Max games to show
  limit?: number;
  faqs?: { question: string; answer: string }[];
  related?: { label: string; href: string }[];
}

const lc = (s: string) => s.toLowerCase();
const hasTag = (g: Game, t: string | string[]) => {
  const tags = Array.isArray(t) ? t : [t];
  return g.tags?.some((gt) => tags.some((tt) => lc(gt).includes(lc(tt))));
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
    sortBy: "rating",
    limit: 40,
    related: [
      { label: "All Games", href: "/games" },
      { label: "Top Rated", href: "/collections/top-rated-games" },
      { label: "Most Played", href: "/collections/most-played-games" },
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

  // Sort
  const sortKey = topic.sortBy ?? "rating";
  games.sort((a, b) => {
    if (sortKey === "plays") return b.plays - a.plays;
    return b.rating - a.rating;
  });

  // Limit
  const limit = topic.limit ?? 60;
  return games.slice(0, limit);
}
