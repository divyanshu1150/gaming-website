/**
 * Hand-written guides for individual games. A guide adds original content to
 * the game page (and replaces the generic meta description), which is what
 * gives Google a reason to index pages whose publisher descriptions are
 * duplicated across hundreds of other game sites.
 */
export interface GameGuide {
  /** Meta description, 140–160 chars. */
  summary: string;
  overview: string[];
  howToPlay: string[];
  tips: string[];
  updatedAt: string;
}

export const GAME_GUIDES: Record<string, GameGuide> = {
  "2048": {
    summary:
      "Play 2048 free online. Learn the corner strategy, how tiles merge, and the mistakes that end most runs — with a full beginner's guide.",
    overview: [
      "2048 is played on a 4×4 grid. Every move slides all tiles in one direction, and two tiles with the same number merge into one tile worth their sum. After each move a new 2 (or occasionally a 4) appears in an empty square. You win by building a 2048 tile, and lose when the board is full with no merges left.",
      "The rules take ten seconds to learn, but the game is really about space management. Most runs end not because of bad luck but because the largest tiles drift into the middle of the board, where they block everything else.",
    ],
    howToPlay: [
      "Use the arrow keys or WASD (swipe on mobile) to slide every tile at once.",
      "Matching tiles that collide merge: 2+2 makes 4, 4+4 makes 8, and so on.",
      "A new tile appears after every move that changes the board.",
      "Keep going until you reach 2048 — then keep playing to chase a higher score.",
    ],
    tips: [
      "Pick one corner and keep your largest tile there for the whole game.",
      "Mostly use only two directions (for example left and down) so the big tile never leaves its corner.",
      "Keep the row along your corner full, so a stray move can't drag the big tile out.",
      "Build a descending chain along the edge — 512, 256, 128 — so merges cascade toward the corner.",
      "Avoid the direction that pulls your big tile away unless there is no other legal move.",
    ],
    updatedAt: "2026-11-29",
  },
  "2048-classic": {
    summary:
      "Play 2048 Classic free in your browser. How scoring works, why boards lock up, and five habits that get you to the 2048 tile more often.",
    overview: [
      "2048 Classic is the original sliding-number puzzle: merge equal tiles on a 4×4 board until one of them reads 2048. Your score goes up by the value of every merged tile, so a single 1024+1024 merge is worth more than hundreds of small ones.",
      "If you already know the basics, this version is a good place to work on consistency. The difference between a 1024 finish and a 2048 finish is usually one or two careless moves in the middle of the game, not the opening.",
    ],
    howToPlay: [
      "Slide tiles with the arrow keys or by swiping.",
      "Tiles with the same number merge when they touch.",
      "Each merge adds the new tile's value to your score.",
      "The game ends when no move can change the board.",
    ],
    tips: [
      "Before each move, look at where the new tile could spawn — never leave a single empty square next to your biggest tile.",
      "Merge small tiles early; a board full of 2s and 4s locks up fast.",
      "When the board gets crowded, slow down. Most lost games come from fast moves late in a run.",
      "If your corner tile gets pushed out, rebuild in the same corner instead of switching strategies.",
    ],
    updatedAt: "2026-11-29",
  },
  "wordle-plus": {
    summary:
      "Play Wordle+ free with unlimited puzzles — no daily limit, no ads. Learn the colour rules, good starting words, and how to solve in 3–4 guesses.",
    overview: [
      "Wordle+ is an open-source take on Wordle with one big difference: you are not limited to one puzzle a day. Finish a word and start the next immediately. It also adds extra word lengths, a colour-blind mode, and a high-contrast theme.",
      "Because you can play as many rounds as you like, it is the best way to practise a solving method. Try the same starting word for twenty games and you will quickly learn which follow-up guesses work.",
    ],
    howToPlay: [
      "Type a five-letter word and press Enter.",
      "Green means the letter is in the word and in the right spot.",
      "Yellow means the letter is in the word but in a different spot.",
      "Grey means the letter is not in the word. You have six guesses.",
    ],
    tips: [
      "Open with a word that uses common letters, such as CRANE, SLATE, or RAISE.",
      "Use your second guess to test five new letters instead of chasing one yellow letter.",
      "Remember that letters can repeat — words like SPELL or LEVEL catch many players out.",
      "Move yellow letters to a new position on every guess; the same spot is already ruled out.",
    ],
    updatedAt: "2026-11-29",
  },
  "hello-wordl": {
    summary:
      "Play Hello Wordl free — the Wordle-style word game with unlimited rounds. Rules, colour meanings, and tips for solving faster.",
    overview: [
      "Hello Wordl is a clean, ad-free word-guessing game in the style of Wordle. You have six tries to find a hidden word, and each guess tells you which letters are correct, which are misplaced, and which are not in the word at all.",
      "There is no daily limit, so it works well as a quick warm-up or as practice between daily puzzles elsewhere.",
    ],
    howToPlay: [
      "Type a word and press Enter to submit it.",
      "Green tiles are correct letters in the correct spot.",
      "Yellow tiles are correct letters in the wrong spot.",
      "Grey tiles are letters that do not appear in the word.",
    ],
    tips: [
      "Lock in green letters and build every next guess around them.",
      "Avoid reusing grey letters — each guess should rule out new letters.",
      "If you are stuck with several possible answers, guess a word that tests the differing letters at once.",
      "Common endings like -ER, -ED, and -LY are worth testing early.",
    ],
    updatedAt: "2026-11-29",
  },
  wordle: {
    summary:
      "Play Wordle free with a new random word every game — no account needed. The rules, what the colours mean, and a simple solving method.",
    overview: [
      "This Wordle starts a fresh random five-letter word every time you press New Game, so there is no waiting for tomorrow's puzzle. The rules match the game everyone knows: six guesses, with coloured tiles telling you how close you are.",
      "It runs entirely in your browser with no sign-in, which makes it handy for a quick round on a work or school computer.",
    ],
    howToPlay: [
      "Type a five-letter word and press Enter.",
      "Green: right letter, right spot. Yellow: right letter, wrong spot. Grey: not in the word.",
      "Use the clues to narrow the answer within six guesses.",
      "Press New Game for another word.",
    ],
    tips: [
      "Spend your first two guesses covering ten different common letters.",
      "Write down the positions yellow letters cannot be in — it narrows things fast.",
      "Think about double letters if you are running out of options.",
    ],
    updatedAt: "2026-11-29",
  },
  sudoku: {
    summary:
      "Play Sudoku free online with three difficulty levels and no ads. The rules, how to start a puzzle, and solving techniques for beginners.",
    overview: [
      "Sudoku is a 9×9 grid split into nine 3×3 boxes. Some numbers are given; your job is to fill the rest so that every row, every column, and every box contains the digits 1 to 9 exactly once. There is no maths involved — only logic.",
      "This version generates a new puzzle each time and offers three difficulty levels, so you can start easy and move up as the techniques click.",
    ],
    howToPlay: [
      "Click an empty cell, then type or choose a number from 1 to 9.",
      "Each row must contain 1–9 with no repeats.",
      "Each column and each 3×3 box must also contain 1–9 with no repeats.",
      "The puzzle is solved when every cell is filled correctly.",
    ],
    tips: [
      "Start with the numbers that already appear most often on the board — they have the fewest places left.",
      "Look for a cell where only one digit is possible (a 'naked single').",
      "Check each box for a digit that can only fit in one cell (a 'hidden single').",
      "Never guess on a real Sudoku: a well-made puzzle always has a logical next step.",
    ],
    updatedAt: "2026-11-29",
  },
  "sudoku-classic": {
    summary:
      "Play Sudoku Classic free — Easy to Insane difficulty, a timer, and a mistake counter. Tips for solving cleanly without errors.",
    overview: [
      "Sudoku Classic offers four difficulty levels, from Easy to Insane, with a timer and a mistake counter. That makes it a good fit for players who already know the rules and want to get faster or more accurate.",
      "The mistake counter changes how you play: instead of trying numbers to see what sticks, you are pushed to only place a digit when you are sure.",
    ],
    howToPlay: [
      "Choose a difficulty: Easy, Medium, Hard, or Insane.",
      "Click a blank cell, then click a number to place it.",
      "Every row, column, and 3×3 box must contain 1–9 without repeats.",
      "Wrong entries are counted, so aim to finish with zero mistakes.",
    ],
    tips: [
      "On Hard and Insane, scan the whole board for singles before committing to any number.",
      "Work one digit at a time: find every place the 7s can go, then the 8s, and so on.",
      "If two cells in a box can only hold the same two digits, remove those digits from the rest of the box.",
      "Speed comes from scanning patterns, not from rushing — accuracy first, then time.",
    ],
    updatedAt: "2026-11-29",
  },
  minesweeper: {
    summary:
      "Play Minesweeper free online — Easy, Medium, and Hard boards, no ads. How the numbers work and how to clear the board without guessing.",
    overview: [
      "Minesweeper hides mines under a grid of covered cells. Reveal a safe cell and it shows a number: how many of its eight neighbours contain a mine. Use those numbers to work out where the mines are, flag them, and uncover everything else.",
      "It looks like a game of luck at first, but almost every move on a good board can be worked out with logic.",
    ],
    howToPlay: [
      "Left-click a cell to reveal it.",
      "A number shows how many mines touch that cell.",
      "Right-click to place a flag on a cell you think hides a mine.",
      "Reveal every safe cell to win. Click a mine and the game ends.",
    ],
    tips: [
      "Start near a corner or the middle — your first clicks are about opening space.",
      "A '1' touching exactly one hidden cell means that cell is a mine.",
      "When a number already has all its mines flagged, every other neighbour is safe.",
      "Look for the 1-2-1 and 1-2-2-1 patterns along walls; they always resolve the same way.",
    ],
    updatedAt: "2026-11-29",
  },
  "minesweeper-pro": {
    summary:
      "Play Minesweeper Pro free — a fast, Windows-style Minesweeper with custom difficulty. Patterns and tips to clear boards faster.",
    overview: [
      "Minesweeper Pro recreates the look of the classic Windows game with fast rendering and adjustable difficulty. If you are moving up from beginner boards, it is a good place to practise the patterns that let you clear a board without guessing.",
      "Expert players rarely think about single cells — they recognise shapes in the numbers and clear whole regions at once.",
    ],
    howToPlay: [
      "Left-click to reveal a cell; right-click to flag or unflag a mine.",
      "Numbers count the mines in the eight surrounding cells.",
      "Clear every non-mine cell to win.",
    ],
    tips: [
      "Learn the 1-1 pattern on an edge: the cell after the second 1 is always safe.",
      "Flag only when it helps you count; on bigger boards, flagging every mine costs time.",
      "When you truly must guess, guess early rather than at the end of a long game.",
      "Work along the edges of revealed areas instead of jumping around the board.",
    ],
    updatedAt: "2026-11-29",
  },
  snake: {
    summary:
      "Play Snake free online — the classic arcade game in HTML5, no ads. Controls, rules, and strategies to grow your snake longer.",
    overview: [
      "Snake is one of the oldest video games still played today. You steer a snake around the board, eat food to grow longer, and lose the moment you hit a wall or your own tail. Every bite makes the next one harder, because there is less free space to move.",
      "This version keeps the classic rules with smooth HTML5 movement and works on desktop and mobile.",
    ],
    howToPlay: [
      "Steer with the arrow keys or WASD.",
      "Eat the red food to grow longer and score points.",
      "Avoid the walls and your own body.",
      "The snake never stops moving, so plan your turns ahead.",
    ],
    tips: [
      "Stay near the edges early on and leave the middle open for later.",
      "Move in wide zig-zag lines across the board once the snake gets long.",
      "Never turn into a pocket smaller than your snake's length.",
      "Don't chase food in a straight line if it means trapping yourself — take the long way.",
    ],
    updatedAt: "2026-11-29",
  },
  "snake-advanced": {
    summary:
      "Play Snake Advanced free — classic Snake with adjustable speed and pass-through walls. Settings explained and tips for high scores.",
    overview: [
      "Snake Advanced adds two settings to the classic formula: adjustable difficulty, and a toggle that lets the snake either pass through walls or crash into them. With wall wrap-around on, the board behaves like a loop, which changes how you plan routes.",
      "It is a good choice if the original feels too easy, or if you want a more relaxed game with walls turned off.",
    ],
    howToPlay: [
      "Use the arrow keys to steer.",
      "Eat fruit to grow longer.",
      "Avoid running into your own body.",
      "Change difficulty and wall behaviour in the settings.",
    ],
    tips: [
      "With wrap-around walls on, the shortest path to food often goes through the edge.",
      "Raise the speed gradually — reaction time improves faster than you expect.",
      "On high speeds, plan two turns ahead instead of reacting to the food.",
    ],
    updatedAt: "2026-11-29",
  },
  "tetris-classic": {
    summary:
      "Play Tetris Classic free online — falling blocks, line clears, and a leaderboard, no ads. Controls and strategies to survive longer.",
    overview: [
      "Tetris Classic is a faithful falling-block puzzle: seven shapes drop from the top, and you rotate and place them to complete horizontal lines. Full lines disappear and the game speeds up as you clear more, until the stack reaches the top.",
      "It includes a name-entry leaderboard, so you have a score to beat each time you play.",
    ],
    howToPlay: [
      "Move pieces left and right with the arrow keys.",
      "Rotate pieces with the up arrow.",
      "Press down to drop a piece faster.",
      "Fill a horizontal line completely to clear it.",
    ],
    tips: [
      "Keep the stack as flat as possible — tall towers and deep holes end games.",
      "Leave one column open at the side for long I-pieces to clear several lines at once.",
      "Avoid covering empty gaps; a hidden hole can take many lines to dig out.",
      "Look at where the next piece will fit before the current one lands.",
    ],
    updatedAt: "2026-11-29",
  },
  solitairey: {
    summary:
      "Play 20 solitaire games free — Klondike, Spider, FreeCell, Pyramid, Golf and more, with undo and no ads. Rules and tips for each.",
    overview: [
      "This collection bundles 20 solitaire card games in one place, including Klondike, Spider, FreeCell, Pyramid, Golf, Scorpion, and Monte Carlo. Each variant has its own rules page, plus undo, restart, and new-game buttons.",
      "If you only know Klondike (the classic Windows solitaire), try FreeCell next — almost every deal can be won with careful play, which makes it a great logic puzzle.",
    ],
    howToPlay: [
      "Choose a solitaire variant from the menu.",
      "Click and drag cards to move them.",
      "In most variants, build foundation piles by suit from Ace to King.",
      "Use Undo to take back a move.",
    ],
    tips: [
      "In Klondike, prioritise moves that turn over face-down cards.",
      "In FreeCell, keep free cells empty as long as you can — they are your most valuable resource.",
      "In Spider, try to empty a column early; an empty column makes long moves possible.",
      "Don't rush cards to the foundation if you still need them to build on the tableau.",
    ],
    updatedAt: "2026-11-29",
  },
  "mahjong-solitaire-mah": {
    summary:
      "Play Mahjong Solitaire free online — match pairs of free tiles to clear the board. The 'free tile' rule explained, plus tips to avoid getting stuck.",
    overview: [
      "Mahjong Solitaire uses traditional mahjong tiles stacked in a layout. Remove the board by matching identical pairs — but only tiles that are 'free'. A tile is free when nothing sits on top of it and it is open on its left or right side.",
      "It is a calm, single-player puzzle, completely different from four-player mahjong. The challenge is choosing which pair to remove, because the order decides whether the board can be cleared.",
    ],
    howToPlay: [
      "Click two identical free tiles to remove them.",
      "A tile is free if no tile is on top and it is open on the left or right.",
      "Clear every tile to win.",
      "If no free pairs remain, the game is stuck.",
    ],
    tips: [
      "Work on tall stacks and long rows first — they hide the most tiles.",
      "When three or four matching tiles are free, choose the pair that unlocks the most tiles underneath.",
      "Avoid removing a pair if the other two copies are trapped under each other.",
      "Clear the ends of long rows early so the middle tiles become free.",
    ],
    updatedAt: "2026-11-29",
  },
  "connect-four-kenrick": {
    summary:
      "Play Connect Four free online vs a strong AI or a friend. The rules, how the computer thinks, and strategies to win more games.",
    overview: [
      "Connect Four is a two-player strategy game: drop discs into a seven-column grid and be the first to line up four in a row — horizontally, vertically, or diagonally. This version includes a computer opponent built on the minimax algorithm, a two-player mode, and an AI-vs-AI mode.",
      "Because the AI searches ahead, it will punish obvious mistakes. Beating it takes real planning.",
    ],
    howToPlay: [
      "Click a column to drop your disc to the lowest free space.",
      "Players take turns.",
      "Connect four of your discs in a line to win.",
      "Choose Human vs AI or Human vs Human.",
    ],
    tips: [
      "Take the centre column early — it is part of the most possible fours.",
      "Look for threats you can create two at a time; your opponent can only block one.",
      "Before every move, check whether your disc gives the opponent a spot directly above it.",
      "Build threats on rows that will be filled at the right moment later in the game.",
    ],
    updatedAt: "2026-11-29",
  },
  "checkers-draughts": {
    summary:
      "Play Checkers (Draughts) free online vs the computer, with Italian, Turkish, Brazilian and International rules. Basics and winning tips.",
    overview: [
      "Draughts — called checkers in the US — is played on the dark squares of a board. Pieces move diagonally forward, capture by jumping over an opponent's piece, and become kings when they reach the far row. This version supports several international rule sets.",
      "Rules differ slightly between variants, for example whether kings can move multiple squares and whether captures are compulsory, so check the variant before you start.",
    ],
    howToPlay: [
      "Click a piece, then click where it should move (diagonally).",
      "Capture by jumping over an opposing piece to an empty square.",
      "Chain several jumps in one turn when possible.",
      "Reach the opponent's back row to crown a king.",
    ],
    tips: [
      "Keep your back row filled as long as you can to stop the opponent crowning kings.",
      "Control the centre — pieces there have more moves.",
      "Move pieces in pairs so they protect each other from jumps.",
      "Count captures before trading: in many variants captures are forced, which can be used as a trap.",
    ],
    updatedAt: "2026-11-29",
  },
  "reversi-ogeon": {
    summary:
      "Play Reversi (Othello) free online vs the computer. How flipping works, why corners matter, and strategy tips for beginners.",
    overview: [
      "Reversi, also sold as Othello, is played on an 8×8 board. Each move must trap at least one line of your opponent's discs between the disc you place and one of your own; every trapped disc flips to your colour. The player with the most discs when the board fills wins.",
      "The lead swings wildly from move to move, so the score in the middle of the game means very little. Position matters far more than disc count.",
    ],
    howToPlay: [
      "Click a valid square to place a disc.",
      "Your disc must trap one or more opponent discs in a straight line.",
      "Trapped discs flip to your colour.",
      "When neither player can move, the player with more discs wins.",
    ],
    tips: [
      "Corners can never be flipped — take them whenever you can.",
      "Avoid the squares diagonally next to an empty corner; they hand the corner to your opponent.",
      "Early on, flipping fewer discs is often better, because it limits your opponent's options.",
      "Try to leave your opponent with as few legal moves as possible.",
    ],
    updatedAt: "2026-11-29",
  },
  "battleship-bgtti": {
    summary:
      "Play Battleship free online vs the computer or a friend. Place your fleet, call your shots, and use a search pattern that finds ships faster.",
    overview: [
      "Battleship is a guessing game with a lot of hidden logic. Each player places a fleet of ships on a grid, then takes turns firing at coordinates on the opponent's grid. Hits and misses are marked until one fleet is completely sunk.",
      "This version supports playing against the computer or passing one device between two players.",
    ],
    howToPlay: [
      "Drag your ships onto your grid to position them.",
      "Press Start Game.",
      "Click squares on the enemy grid to fire.",
      "Sink every enemy ship to win.",
    ],
    tips: [
      "Fire in a checkerboard pattern — every ship covers at least two squares, so you never need to check neighbours first.",
      "After a hit, test the four neighbouring squares, then follow the line.",
      "Hunt for the largest remaining ship; it limits where the smaller ones can be.",
      "When placing ships, avoid lining them all up along the edges — opponents often check there.",
    ],
    updatedAt: "2026-11-29",
  },
  "ultimate-chess": {
    summary:
      "Play chess free online vs the computer (Easy, Medium, Hard) or a friend on one device. How to move, plus opening tips for beginners.",
    overview: [
      "Ultimate Chess is a straightforward browser chess game with two modes: Player vs Player on the same device, and Player vs AI with Easy, Medium, and Hard settings. Moves are highlighted — green squares for moves, red squares for captures — which makes it friendly for learning.",
      "Start on Easy if you are new, and move up a level once you win consistently.",
    ],
    howToPlay: [
      "Click a piece to select it.",
      "Click a green square to move, or a red square to capture.",
      "Checkmate the opponent's king to win.",
      "Use Restart for a new game in the same mode.",
    ],
    tips: [
      "Control the centre squares with pawns and knights in the opening.",
      "Develop your knights and bishops before moving your queen out.",
      "Castle early to keep your king safe.",
      "Before each move, check what your opponent's last move is attacking.",
    ],
    updatedAt: "2026-11-29",
  },
  aichessgame: {
    summary:
      "Play chess free against a strong AI. Choose white or black, see a live evaluation bar, and take back moves — great for practising.",
    overview: [
      "AI Chess pits you against a capable chess engine. You can play as white or black, and an evaluation bar beside the board shows who is better in real time. A take-back button lets you undo mistakes, which turns every game into a lesson.",
      "Use the evaluation bar as a training tool: when it swings sharply after your move, take it back and look for what you missed.",
    ],
    howToPlay: [
      "Pick a colour to play.",
      "Click a piece, then click a highlighted square to move.",
      "Use Take Back to undo your last move.",
      "Watch the evaluation bar to see who is winning.",
    ],
    tips: [
      "Play the same opening repeatedly so you learn its typical plans.",
      "When the evaluation drops after your move, undo it and find the threat you missed.",
      "Trade pieces when you are ahead and avoid trades when you are behind.",
      "Look for checks, captures, and threats — in that order — on every move.",
    ],
    updatedAt: "2026-11-29",
  },
  "tic-tac-toe-html": {
    summary:
      "Play Tic Tac Toe free online vs the computer or a friend. The rules, why perfect play always draws, and how to win against mistakes.",
    overview: [
      "Tic Tac Toe is the classic three-in-a-row game on a 3×3 grid. Players take turns placing X and O, and the first to complete a row, column, or diagonal wins. You can play against the computer or with a friend on the same device.",
      "With perfect play from both sides, every game is a draw — so winning is about setting traps your opponent does not see.",
    ],
    howToPlay: [
      "Click an empty square to place your mark.",
      "Players alternate turns.",
      "Get three in a row, column, or diagonal to win.",
      "If the board fills with no line, the game is a draw.",
    ],
    tips: [
      "Opening in a corner gives your opponent the most chances to go wrong.",
      "Aim for a fork: a move that creates two winning threats at once.",
      "Always block an opponent's two-in-a-row before building your own.",
    ],
    updatedAt: "2026-11-29",
  },
  "pacman-canvas": {
    summary:
      "Play Pac-Man free online — the arcade classic in HTML5 with real ghost AI and power pellets. Controls and tips for clearing mazes.",
    overview: [
      "Pac-Man Canvas recreates the 1980 arcade game: guide Pac-Man through a maze, eat every dot, and avoid the four ghosts. Eating a power pellet turns the ghosts blue for a short time, so you can eat them for bonus points.",
      "Each ghost hunts differently, which is what makes Pac-Man more strategic than it first looks.",
    ],
    howToPlay: [
      "Move Pac-Man with the arrow keys.",
      "Eat every dot in the maze to clear the level.",
      "Avoid ghosts, or eat a power pellet to make them vulnerable.",
      "Eat blue ghosts for bonus points before they recover.",
    ],
    tips: [
      "Save power pellets until ghosts are close, so you can eat several in a row.",
      "Use the side tunnels — ghosts slow down inside them.",
      "Clear the hard-to-reach corners first while the maze is still open.",
      "Keep moving; Pac-Man is most vulnerable when cornered at a dead end.",
    ],
    updatedAt: "2026-11-29",
  },
  hexgl: {
    summary:
      "Play HexGL free — a futuristic WebGL racing game with neon tracks and extreme speed. Controls, plus tips for cleaner, faster laps.",
    overview: [
      "HexGL is a fast anti-gravity racer built in WebGL, inspired by futuristic racing games like Wipeout. You pilot a ship around a neon track at very high speed, and touching the walls costs you both speed and shield.",
      "It is one of the most impressive games that runs in a browser without any download, and it rewards smooth driving over aggression.",
    ],
    howToPlay: [
      "Steer with the arrow keys or WASD.",
      "Hold X or the down arrow to brake.",
      "Finish laps as quickly as possible without hitting the walls.",
    ],
    tips: [
      "Brake slightly before sharp corners rather than in the middle of them.",
      "Take the inside line through bends to shorten the lap.",
      "Wall hits drain your shield — a clean lap is faster than a reckless one.",
      "Close other tabs on older computers; WebGL games run smoother with fewer tabs open.",
    ],
    updatedAt: "2026-11-29",
  },
  "pong-browser": {
    summary:
      "Play Pong free online vs the computer, from Very Easy to Inhuman difficulty. Controls, settings, and tips to return every shot.",
    overview: [
      "Pong is the original video game rally: two paddles, one ball, and the first to miss loses the point. This version adds difficulty settings from Very Easy to Inhuman, customisable graphics, and a CPU-vs-CPU mode you can watch.",
    ],
    howToPlay: [
      "Choose 1-player or CPU vs CPU.",
      "Move your paddle with the mouse or W and S keys.",
      "Hit the ball past the opponent's paddle to score.",
    ],
    tips: [
      "Hit the ball with the edge of your paddle to send it at a sharper angle.",
      "Return to the centre after each shot so you can reach both sides.",
      "On high difficulties, steep angles are the only reliable way to score.",
    ],
    updatedAt: "2026-11-29",
  },
  "neon-circuit": {
    summary:
      "Play Neon Circuit free — rotate pipe tiles to connect power to every terminal. 40 levels across 8 zones, with tips for solving harder grids.",
    overview: [
      "Neon Circuit is a rotation puzzle. Each tap turns a pipe tile 90 degrees, and your goal is to form one continuous glowing circuit from the power source to every terminal. Its 40 handcrafted levels move through 8 zones, starting from small 4×4 grids and growing more complex.",
    ],
    howToPlay: [
      "Tap or click a tile to rotate it 90 degrees.",
      "Connect the power source to every terminal.",
      "The level is complete when the whole circuit lights up.",
    ],
    tips: [
      "Start with tiles on the edges and corners — they have the fewest valid rotations.",
      "Terminals are dead ends, so their connecting pipe can usually only face one way.",
      "Straight pipes only have two real orientations; set them early.",
      "Work outward from pieces you are certain about instead of from the power source.",
    ],
    updatedAt: "2026-11-29",
  },
  findthedifferent: {
    summary:
      "Play Find the Difference free online — spot the differences between two pictures. A simple scanning method to find them faster.",
    overview: [
      "Find the Difference shows two pictures that look identical. Your job is to spot every small change between them — a missing object, a different colour, or a shifted detail. Levels get harder as the differences become smaller and the images busier.",
    ],
    howToPlay: [
      "Compare the two pictures side by side.",
      "Click a spot where the images differ.",
      "Find every difference to complete the level.",
    ],
    tips: [
      "Scan the images in a grid, one section at a time, instead of looking at the whole picture.",
      "Check edges and backgrounds — differences often hide away from the main subject.",
      "Look for colour changes first, then missing items, then shapes that have moved.",
      "Avoid random clicking; many versions penalise wrong guesses.",
    ],
    updatedAt: "2026-11-29",
  },
  "simon-says": {
    summary:
      "Play Simon Says free online — repeat the growing sequence of coloured lights and tones. How the game works and memory tricks to go further.",
    overview: [
      "Simon Says is the electronic memory game from 1978, rebuilt for the browser with real button tones. The game lights up a sequence of coloured buttons; you repeat it. Each round adds one more step, and a single wrong press ends the game.",
      "Most people stall somewhere between 8 and 12 steps. Getting past that is less about raw memory and more about how you store the sequence.",
    ],
    howToPlay: [
      "Watch the buttons light up in order.",
      "Click the buttons in the same order.",
      "Each round adds one step to the end of the sequence.",
      "One mistake ends the game — try to beat your high score.",
    ],
    tips: [
      "Say the colours out loud or in your head ('red, red, blue…') — words are easier to hold than flashes.",
      "Group the sequence into chunks of three or four, like a phone number.",
      "Only the last step is new each round, so focus on adding it to the chunks you already have.",
      "Listen to the tones as well as watching the colours; sound is a second memory cue.",
    ],
    updatedAt: "2026-11-29",
  },
  "simon-game-web": {
    summary:
      "Play the Simon memory game free in your browser — watch the coloured flashes, repeat the pattern, and see how long a sequence you can remember.",
    overview: [
      "This Simon game flashes a sequence of coloured lights, each with its own tone, and asks you to repeat it. Every level adds one step. It is a simple, quick test of short-term memory and concentration that works well as a two-minute break.",
    ],
    howToPlay: [
      "Press any key to start.",
      "Watch the sequence of coloured flashes.",
      "Click the buttons in the same order.",
      "Each level adds one step; one mistake ends the game.",
    ],
    tips: [
      "Turn the sound on — linking each colour to its tone makes sequences much easier to recall.",
      "Repeat the full sequence silently while it plays, rather than waiting until it finishes.",
      "If you lose focus, take a breath before clicking; speed doesn't earn extra points.",
    ],
    updatedAt: "2026-11-29",
  },
  tetris: {
    summary:
      "Play Tetris free online — all seven tetrominoes, hard drop, ghost piece, and rising speed. Controls on desktop and mobile, plus survival tips.",
    overview: [
      "This Tetris has the features modern players expect: a ghost piece that shows where your block will land, a hard drop for instant placement, and speed that increases every level. It also supports swipe and tap controls on phones.",
      "The ghost piece is the biggest help for new players — it removes the guesswork about where a piece will end up, so you can focus on building a clean stack.",
    ],
    howToPlay: [
      "Use the arrow keys to move and rotate pieces.",
      "Press Space to hard-drop a piece instantly.",
      "On mobile, swipe to move and tap to rotate.",
      "Complete horizontal lines to clear them and score.",
    ],
    tips: [
      "Use the ghost piece to line up placements, then hard-drop to save time.",
      "Keep one column empty for a long I-piece and clear four lines at once.",
      "Place S and Z pieces flat whenever possible; standing them up creates holes.",
      "As the speed rises, stop rotating pieces more than needed — decide early.",
    ],
    updatedAt: "2026-11-29",
  },
  "blockrain-tetris": {
    summary:
      "Play Blockrain free — a smooth Tetris-style block puzzle with an autoplay mode where you can watch the AI play. Controls and tips.",
    overview: [
      "Blockrain is a polished, open-source falling-block game in the Tetris style. Besides normal play, it has an autoplay mode where a bot plays on its own — a surprisingly useful way to see how a good stack is built.",
    ],
    howToPlay: [
      "Move blocks with the left and right arrow keys.",
      "Rotate with the up arrow, and drop faster with the down arrow.",
      "Clear full lines to score.",
      "Turn on autoplay to watch the AI.",
    ],
    tips: [
      "Watch autoplay for a minute and notice how flat it keeps the stack.",
      "Avoid leaving single-square gaps that only one piece shape can fill.",
      "Clear lines low in the stack first so the top stays out of danger.",
    ],
    updatedAt: "2026-11-29",
  },
  "sudoku-timer": {
    summary:
      "Play timed Sudoku free — 3, 5, or 10 minute challenges across four difficulty levels. Tips for solving faster under a countdown.",
    overview: [
      "This Sudoku adds a countdown: choose 3, 5, or 10 minutes, then try to finish before time runs out. There are four difficulty levels, a pause button, and an auto-solve option for when you want to check your work.",
      "Timed play rewards a systematic scanning method. Players who jump around the grid looking for anything usually run out of time; players who scan one digit at a time finish.",
    ],
    howToPlay: [
      "Pick a difficulty and a time limit.",
      "Click a cell and type a number from 1 to 9.",
      "Every row, column, and 3×3 box must contain each digit once.",
      "Finish before the timer runs out. Pause if you need to.",
    ],
    tips: [
      "Start with 10 minutes on Easy and work down; a 3-minute Hard puzzle takes practice.",
      "Scan for one digit across the whole grid, fill every certain spot, then move to the next digit.",
      "Fill a nearly complete row, column, or box immediately — it's the fastest win available.",
      "Save auto-solve for checking a finished attempt; using it mid-puzzle doesn't build speed.",
    ],
    updatedAt: "2026-11-29",
  },
  "lights-out": {
    summary:
      "Play Lights Out free online — switch off every light, but each click also flips its neighbours. Rules, modes, and the trick for solving it.",
    overview: [
      "Lights Out is a grid of lights. Clicking one toggles it and its four neighbours (up, down, left, right). The goal is to switch every light off. This version includes Normal, Pixel Art, Random, and Sandbox modes, plus a move counter.",
      "The puzzle looks chaotic, but it has a neat property: the order of your clicks doesn't matter, and clicking the same light twice cancels out. That makes it a logic puzzle rather than a guessing game.",
    ],
    howToPlay: [
      "Click a light to toggle it and its adjacent neighbours.",
      "Turn off every light on the board to win.",
      "Use Normal mode for guaranteed-solvable puzzles.",
      "Try to solve it in as few moves as possible.",
    ],
    tips: [
      "Use 'chasing the lights': for each lit square in a row, click the square directly below it, working row by row down the board.",
      "When only the bottom row is lit, the pattern tells you which top-row squares to click before chasing again.",
      "Never click the same square twice in a solution — it just undoes itself.",
      "Use Sandbox mode to experiment and learn how patterns interact.",
    ],
    updatedAt: "2026-11-29",
  },
  "sliding-tiles-puzzle": {
    summary:
      "Play the 15-Puzzle free online — slide numbered tiles into order using one empty space. A step-by-step method that solves any board.",
    overview: [
      "The 15-Puzzle is a 4×4 frame holding fifteen numbered tiles and one gap. Slide tiles into the gap until they read 1 to 15 in order. It became a worldwide craze in the 1880s and is still a great test of planning. This version adds challenge layouts like spirals and magic squares.",
      "It looks hard, but there is a reliable method: solve it in layers instead of trying to place every tile at once.",
    ],
    howToPlay: [
      "Click a tile next to the empty space to slide it.",
      "Arrange the tiles from 1 to 15 in order.",
      "Choose different challenge layouts from the menu.",
    ],
    tips: [
      "Solve the top row (1–4) first, then the second row (5–8). Don't disturb them afterwards.",
      "Place the last two tiles of a row together: line them up below their spots, then rotate them in.",
      "With two rows done, solve the left columns (9 and 13, then 10 and 14) the same way.",
      "Finish the last three tiles by cycling them around the remaining 2×2 square.",
    ],
    updatedAt: "2026-11-29",
  },
  "sokoban-omerkel": {
    summary:
      "Play Sokoban free online — push every box onto its target without getting stuck. The rules, undo, and tips for planning solutions.",
    overview: [
      "Sokoban (Japanese for 'warehouse keeper') is a box-pushing puzzle from 1982. You walk around a warehouse and push boxes onto marked storage spots. You can only push, never pull, and only one box at a time — so a box pushed into a corner is stuck forever.",
      "This version includes many levels, a random level generator, and undo, so you can experiment freely.",
    ],
    howToPlay: [
      "Move with the arrow keys or the on-screen controls.",
      "Walk into a box to push it.",
      "Get every box onto a marked storage spot to finish the level.",
      "Use Undo if a box gets stuck.",
    ],
    tips: [
      "Never push a box into a corner unless that corner is a target.",
      "A box against a wall can only move along that wall — check there's a target on it first.",
      "Work out which box goes to which target before you move anything.",
      "Keep space to walk around boxes; many levels are lost by blocking your own path.",
    ],
    updatedAt: "2026-11-29",
  },
  "frogger-jmiguel": {
    summary:
      "Play Frogger free online — cross busy roads, hop across logs, and reach the safe zones. Controls and timing tips for the arcade classic.",
    overview: [
      "Frogger is the 1981 arcade game about getting a frog home. The bottom half of the screen is a road full of cars, trucks, and buses; the top half is a river you cross by hopping on floating logs and lily pads. Touch a vehicle or fall in the water and you lose a life.",
    ],
    howToPlay: [
      "Move the frog with the arrow keys.",
      "Cross the traffic lanes without getting hit.",
      "Hop across the river on logs and lily pads.",
      "Reach each safe zone at the top to complete the level.",
    ],
    tips: [
      "Wait on the safe middle strip to time the river crossing.",
      "Watch two lanes ahead, not just the one in front of you.",
      "On logs, keep an eye on the screen edge — riding a log off-screen costs a life.",
      "Moving sideways is often safer than moving forward into a gap that's closing.",
    ],
    updatedAt: "2026-11-29",
  },
  "pac-man-harto": {
    summary:
      "Play Pac-Man free online with accurate ghost AI — Blinky, Pinky, Inky, and Clyde. How each ghost hunts you and how to use that to survive.",
    overview: [
      "This Pac-Man clone reproduces the original ghost behaviour, and that is the key to playing well. Each ghost chases differently: Blinky heads straight for you, Pinky aims a few tiles ahead of you, Inky's target depends on Blinky's position, and Clyde chases until he gets close, then wanders off.",
      "Once you know these patterns, you can predict where ghosts will turn instead of just running away.",
    ],
    howToPlay: [
      "Move Pac-Man with the arrow keys.",
      "Eat every dot in the maze to advance.",
      "Eat a power pellet to make the ghosts vulnerable.",
      "Press N for a new game and P to pause.",
    ],
    tips: [
      "Pinky aims ahead of you — turning suddenly toward her can make her overshoot.",
      "Clyde backs off when he's close, so he's the least dangerous ghost up close.",
      "Wait near a power pellet until several ghosts approach, then eat them in a chain.",
      "Clear the dots in one area at a time rather than leaving scattered stragglers.",
    ],
    updatedAt: "2026-11-29",
  },
  breakout: {
    summary:
      "Play Breakout free online — bounce the ball, smash every brick, and collect power-ups. Paddle control tips for clearing levels faster.",
    overview: [
      "Breakout is the 1976 arcade classic: a paddle at the bottom, rows of bricks at the top, and a ball you keep in play. Break every brick to clear the level. Miss the ball and you lose a life. This version adds levels and power-ups.",
    ],
    howToPlay: [
      "Move the paddle with the mouse or left/right arrow keys.",
      "Bounce the ball into the bricks to break them.",
      "Don't let the ball fall past your paddle.",
      "Clear every brick to finish the level.",
    ],
    tips: [
      "Where the ball hits the paddle sets its angle — use the edges to aim.",
      "Break a hole through one side so the ball bounces behind the bricks and clears them from above.",
      "Keep the paddle under the ball's landing point early instead of chasing it late.",
    ],
    updatedAt: "2026-11-29",
  },
  "flappy-block": {
    summary:
      "Play Flappy Block free — tap to stay airborne and fly through endless pipes. One-button controls and tips to beat your high score.",
    overview: [
      "Flappy Block is a one-button reflex game in the style of Flappy Bird. Gravity pulls your block down; every tap pushes it up. Fly through the gaps between pipes, and touching anything ends the run. It is simple to learn and very hard to master.",
    ],
    howToPlay: [
      "Click, tap, or press Space or the up arrow to flap.",
      "Fly through the gaps in the pipes.",
      "Each pipe you pass scores a point.",
    ],
    tips: [
      "Use short, steady taps — big bursts make you overshoot gaps.",
      "Aim for the middle of each gap, not the top edge.",
      "Keep a steady rhythm; most crashes come from panic-tapping.",
    ],
    updatedAt: "2026-11-29",
  },
  "whack-a-mole": {
    summary:
      "Play Whack-a-Mole free online — hit as many moles as you can in 60 seconds. How scoring works and tips for faster reactions.",
    overview: [
      "Whack-a-Mole is the arcade and fairground favourite: moles pop out of holes, and you hit them before they duck back down. You have 60 seconds to score as many hits as possible, and the game grades your result at the end.",
    ],
    howToPlay: [
      "Click or tap a mole when it pops up.",
      "Hit as many as you can before the 60 seconds are up.",
      "Try to beat your best score and grade.",
    ],
    tips: [
      "Keep your cursor near the centre of the board so every hole is a short move away.",
      "Watch the whole board with relaxed eyes rather than staring at one hole.",
      "Accuracy beats speed — missed clicks waste time.",
    ],
    updatedAt: "2026-11-29",
  },
  pong: {
    summary:
      "Play Pong free online against the computer — first to 7 points wins. Paddle controls and the angle trick that beats the AI.",
    overview: [
      "Pong, from 1972, is the game that started the video game industry. Two paddles, one ball: return the ball past your opponent to score. This version is a clean, distraction-free match against an AI, first to 7 points.",
    ],
    howToPlay: [
      "Move your paddle with the mouse or the W and S keys.",
      "Return the ball past the AI's paddle to score.",
      "First to 7 points wins.",
    ],
    tips: [
      "Hit the ball with the edge of your paddle for a steeper angle.",
      "Steep shots that bounce off the wall are hardest for the AI to reach.",
      "Drift back to the middle after every return.",
    ],
    updatedAt: "2026-11-29",
  },
  "tic-tac-toe": {
    summary:
      "Play Tic-Tac-Toe free against an unbeatable AI. Can you force a draw? The opening moves and defences that never lose.",
    overview: [
      "This Tic-Tac-Toe AI uses the minimax algorithm, which means it plays perfectly: it will never lose. Your real goal is to never lose either. Perfect play from both sides always ends in a draw, so every draw against this AI is a win for your technique.",
    ],
    howToPlay: [
      "Click an empty square to place your X.",
      "The AI places O.",
      "Three in a row, column, or diagonal wins.",
    ],
    tips: [
      "If the AI takes the centre, take a corner — never an edge.",
      "If you start, opening in a corner gives the most chances for the AI to need precise answers.",
      "Always block a two-in-a-row immediately.",
      "Watch for forks: a move that creates two threats at once can't be blocked.",
    ],
    updatedAt: "2026-11-29",
  },
  platformer: {
    summary:
      "Play a free endless platformer online — run, jump between generated platforms, and collect coins. Controls and tips for longer runs.",
    overview: [
      "This endless platformer builds a new world of platforms as you run. Jump from ledge to ledge, collect coins, and avoid falling into the void as the pace picks up. It supports keyboard and touch controls.",
    ],
    howToPlay: [
      "Move and jump with the arrow keys or WASD.",
      "Collect the yellow coins.",
      "Don't fall off the bottom of the screen.",
    ],
    tips: [
      "Jump from the very edge of a platform to get the most distance.",
      "Skip coins that would pull you into a risky jump — staying alive scores more.",
      "Look ahead at the next two platforms, not just the next one.",
    ],
    updatedAt: "2026-11-29",
  },
  emberwind: {
    summary:
      "Play Emberwind free — a classic HTML5 platformer adventure. Fight enemies, collect loot, and clear levels. Controls and combat tips.",
    overview: [
      "Emberwind is one of the earliest showcase games for HTML5 canvas: a side-scrolling platformer where you fight through enemies, collect loot, and reach the end of each level. It is a good example of how capable browser games were even in the early days of HTML5.",
    ],
    howToPlay: [
      "Move and jump with the arrow keys.",
      "Press Z to attack.",
      "Defeat enemies and reach the end of each level.",
    ],
    tips: [
      "Let enemies come to you and attack as they enter range.",
      "Explore side paths — loot is often tucked away from the main route.",
      "Jump attacks help against enemies on lower ground.",
    ],
    updatedAt: "2026-11-29",
  },
  "color-match": {
    summary:
      "Play Color Match free — a 30-second Stroop effect brain game. Click the ink colour, not the word. Why it's hard and how to score higher.",
    overview: [
      "Color Match is built on the Stroop effect, a famous psychology finding: when the word 'RED' is printed in blue ink, naming the ink colour is slower and more error-prone than it should be, because your brain reads the word automatically. You have 30 seconds to click the right colour as many times as you can.",
    ],
    howToPlay: [
      "Read the colour of the text, not the word itself.",
      "Click the button matching that ink colour.",
      "Score as many correct answers as possible in 30 seconds.",
    ],
    tips: [
      "Blur your focus slightly so you see colour before you read letters.",
      "Look at the first letter only — less text means less interference.",
      "Accuracy first; wrong clicks cost more than a short pause.",
    ],
    updatedAt: "2026-11-29",
  },
  "evolution-of-trust": {
    summary:
      "Play The Evolution of Trust free — an interactive game about why people cooperate or cheat, based on game theory. What you'll learn and how to play.",
    overview: [
      "The Evolution of Trust is an interactive explainer built around the 'prisoner's dilemma' from game theory. You play repeated rounds of a simple trading game against characters with different strategies — always cooperate, always cheat, copy what you did last time, and more — then run tournaments to see which strategies survive.",
      "It takes about 30 minutes and is often recommended in classrooms as a playful introduction to game theory.",
    ],
    howToPlay: [
      "Click through the story and make a choice in each round: cooperate or cheat.",
      "Watch how different personalities respond over repeated games.",
      "Run the tournament and evolution simulations to see which strategies win.",
    ],
    tips: [
      "Try the same choice against every character to see how they differ.",
      "Pay attention to the Copycat strategy — it shows why reciprocity works so well.",
      "Use the sandbox at the end to test your own ideas about what makes trust last.",
    ],
    updatedAt: "2026-11-29",
  },
  "unbolck-me": {
    summary:
      "Play Unblock Me free online — the classic sliding-block puzzle. Rules, why the red block is special, and a planning trick that beats hard levels.",
    overview: [
      "Unblock Me is a sliding-block puzzle on a 6×6 board. You have one red block and a handful of other blocks, each either horizontal or vertical. The red block can only move horizontally; every other block can only move along its own axis. Your job is to slide the red block out through the exit on the right.",
      "Puzzles range from a three-move opener to monsters that take 40+ moves. The design is strict — you can never rotate a block, only slide it — so the solution is a sequence of small moves, not a flash of insight.",
    ],
    howToPlay: [
      "Click and drag a block along its axis to slide it.",
      "The red block exits through the gap on the right edge — move it out to win.",
      "Only one block moves at a time; most puzzles count moves for scoring.",
    ],
    tips: [
      "Work backwards: look at the exit first and ask which block is blocking it, then which block is blocking that one.",
      "Vertical blocks are the real puzzle. Horizontal blocks usually just need to move left or right by one to clear a lane.",
      "If a block has no empty square next to it, something else has to move first — do not fight a stuck block, find the one above or below it.",
      "Count your moves. If you are above the par move count and no closer to the exit, undo and try the other direction.",
    ],
    updatedAt: "2026-12-05",
  },
  "ultra-kick-goal-crazy": {
    summary:
      "Play Ultra Kick: Goal Crazy free online — penalty shootout game. How aim and power work, reading the keeper, and clinching a shootout from 3–3.",
    overview: [
      "Ultra Kick is a penalty-shootout game: step up, aim, choose your power, and strike. Each shot is a small guessing game between you and the goalkeeper, and the keeper's dives get faster as the rounds go on.",
      "A penalty shootout in real football is decided more by routine than by skill, and this game captures that well — the players who do best are the ones who commit to a target before the keeper starts moving.",
    ],
    howToPlay: [
      "Drag the aim indicator to choose where to shoot.",
      "Set the power with the meter; too much and the ball flies over the bar.",
      "Click or release to strike.",
      "Score more penalties than the opponent after the agreed round count.",
    ],
    tips: [
      "Aim low and wide — the top corners look tempting but miss much more often.",
      "Never aim dead centre: the keeper's standing position covers it by default.",
      "Vary your targets. The keeper AI remembers the last two or three shots and dives that way more often.",
      "In sudden death, go for your highest-confidence target, not a trick shot.",
    ],
    updatedAt: "2026-12-05",
  },
  "punch-champions": {
    summary:
      "Play Boxing Hero: Punch Champions free online. Jab, cross, hook and uppercut explained, how to read stamina, and beating the tougher boxers.",
    overview: [
      "Punch Champions is a boxing game where you fight eight computer-controlled opponents of rising difficulty. Each boxer has their own style — brawler, counter-puncher, swarmer — and the fight is won on points if neither boxer is knocked out.",
      "The mechanics borrow from Punch-Out style arcade boxing: every punch costs stamina, blocking drains it slower than dodging, and a well-timed counter does more damage than a flurry.",
    ],
    howToPlay: [
      "Left click to jab, right click (or a modifier key) for a cross.",
      "Hold the block key to guard; dodge with arrow keys or A/D.",
      "Land a combination to fill the special meter, then unleash a heavy punch.",
      "Knock the opponent out or win on points when the round timer runs out.",
    ],
    tips: [
      "Jabs set up everything else. Open with two jabs and watch the opponent's reaction before committing to a power punch.",
      "Dodge then counter — almost every AI opponent leaves a window after a missed punch.",
      "Watch your stamina. A low-stamina punch barely dents a guard and leaves you wide open.",
      "Stay at jab range. Closing all the way in lets the opponent clinch or hook you.",
      "Save your special meter for the last 20 seconds of a round; it swings points more when the opponent is tired.",
    ],
    updatedAt: "2026-12-05",
  },
  "horse-racing": {
    summary:
      "Play Horse Racing: Derby Quest free online — manage, train and race a horse. Stable basics, when to breed, and winning the harder derby cups.",
    overview: [
      "Horse Racing: Derby Quest is a light management game wrapped around short race sequences. You buy a horse, train its stamina, speed and acceleration, enter races, and spend the winnings on upgrades, feed and new horses.",
      "The game runs in two modes: the training screens where you spend time and money, and the race itself, which is short and semi-automatic — you tap to boost at the right moments.",
    ],
    howToPlay: [
      "Train your horse's stats between races; each session costs money and time.",
      "Enter a race that matches your horse's current level.",
      "During the race, tap the boost button when the stamina bar is in the green zone.",
      "Use prize money to upgrade the stable and buy better horses.",
    ],
    tips: [
      "Train stamina first. A fast horse that runs out of energy on the back straight finishes last.",
      "Enter one race below your level before stepping up; easy wins pay almost as much and keep your horse's confidence high.",
      "Save boosts for the last 200 metres. Spending them early wastes stamina you will need to hold the lead.",
      "Do not buy a second horse until the first one wins a mid-tier cup — the economy is tighter than it looks.",
    ],
    updatedAt: "2026-12-05",
  },
  "bubble-blast": {
    summary:
      "Play Bubble Blast free online — the classic bubble shooter. Aiming off walls, when to drop a chain, and the move that clears a stuck board.",
    overview: [
      "Bubble Blast is a bubble shooter in the Puzzle Bobble lineage: a cannon at the bottom fires coloured bubbles at a cluster that slowly descends. Match three or more of the same colour to pop them, and anything they were holding up falls off.",
      "The game is really about geometry, not reflexes. The best shots use the side walls to bank bubbles into gaps you cannot reach in a straight line.",
    ],
    howToPlay: [
      "Aim the cannon with the mouse or arrow keys.",
      "Click (or press space) to fire a bubble.",
      "Three or more same-coloured bubbles touching will pop.",
      "Clear the board, or keep bubbles from reaching the bottom line.",
    ],
    tips: [
      "Bank shots off the side walls can reach gaps that a straight line cannot.",
      "Look for 'hinge' bubbles — one bubble holding up a whole cluster. Pop the hinge and the cluster drops off for huge points.",
      "Save shots of the same colour as the bubble in the cannon preview — if the current shot is blue and the next is blue too, plan both at once.",
      "When the board is close to the bottom line, prioritise drops, not matches.",
    ],
    updatedAt: "2026-12-05",
  },
  "minecraft-flappy-creeper": {
    summary:
      "Play Minecraft Flappy Creeper free online — a Flappy Bird clone with a blocky creeper. Tap rhythm, scoring, and why the first pipe is the hardest.",
    overview: [
      "Minecraft Flappy Creeper is a Flappy Bird clone with a cosmetic Minecraft theme: tap to make the creeper flap, drop between pipes, and keep going as long as you can. The gap between pipes is constant, and so is the pipe speed — which makes this a pure rhythm game.",
      "Flappy Bird looks random and feels random, but the controls are deterministic. Every tap produces exactly the same upward impulse. Once you tune in to the pipe rhythm, scores jump from single digits to the hundreds.",
    ],
    howToPlay: [
      "Tap (click or space) to make the creeper flap upward.",
      "Each tap gives the same upward push; gravity does the rest.",
      "Pass between pipes to score one point each.",
      "Touching a pipe or the ground ends the run.",
    ],
    tips: [
      "Tap slightly sooner than you think. The creeper takes a frame or two to stop falling.",
      "Pick a horizontal line in the middle of the screen and try to keep the creeper on it — it makes the pipe positions easier to read.",
      "Do not aim for the exact centre of a gap; aim slightly above it. Gravity will pull you down.",
      "If you start panicking, pause (tab away) for ten seconds. The reset usually recovers the rhythm.",
    ],
    updatedAt: "2026-12-05",
  },
  "merges-numbers": {
    summary:
      "Play Merges Numbers free online — a 2048-style merge game. How the board fills, chain merges, and why a corner strategy still works here.",
    overview: [
      "Merges Numbers is a 2048-style puzzle: equal-valued tiles merge into a tile of their sum, and the goal is to build the highest-value tile you can before the board locks up. The twist in this version is that new tiles can drop in several positions, not just the empty squares after a swipe.",
      "If you have played 2048, almost everything transfers. The corner strategy — pinning your biggest tile in one corner and building a chain next to it — is still the strongest opening.",
    ],
    howToPlay: [
      "Swipe or arrow-key in a direction to slide every tile.",
      "Two matching numbers that collide merge into one.",
      "Keep merging to build higher-value tiles.",
      "The game ends when no move can change the board.",
    ],
    tips: [
      "Pick a corner — say bottom-left — and keep your largest tile locked there.",
      "Mostly use two directions, down and left. Up and right pull the big tile away.",
      "Build a descending staircase next to the biggest tile: 256, 128, 64, 32. When a new 2 arrives, it rides the chain up.",
      "Do not chase every merge. A small merge in the wrong place clogs the board for five turns.",
    ],
    updatedAt: "2026-12-05",
  },
  "jelly-merge-2026": {
    summary:
      "Play Jelly Merge 2026 free online — a merging-jellies puzzle. Rules, scoring, and a layout tip that stops the board filling up too fast.",
    overview: [
      "Jelly Merge is a drop-to-merge puzzle in the Suika/watermelon-game lineage. Jellies of increasing size drop from the top; when two of the same size touch, they merge into one larger jelly. Fill the container to the top and you lose.",
      "The game is physics-driven, so the board is not a clean grid — jellies roll, pile up and settle at odd angles. Reading where a jelly will settle is half the skill.",
    ],
    howToPlay: [
      "Move left and right to choose where the next jelly drops.",
      "Release to let it fall.",
      "Two same-sized jellies that touch merge into the next size up.",
      "The game ends when a jelly stacks above the top line.",
    ],
    tips: [
      "Build the left and right walls high with mid-size jellies — they trap the big one in the middle.",
      "Do not drop the biggest available jelly on the biggest pile. Save it for a clean merge later.",
      "Small jellies between two bigger ones usually merge themselves as the stack settles. Place the small ones first.",
      "If the board tilts to one side, drop a small jelly far on the opposite side to even it out before the next big drop.",
    ],
    updatedAt: "2026-12-05",
  },
  "spike-rush": {
    summary:
      "Play Spike Rush free online — a fast one-button runner. Controls, how the speed curve works, and a focus trick that doubles your best run.",
    overview: [
      "Spike Rush is a one-button endless runner: dodge spikes, jump walls, fall into gaps. The twist is that the speed climbs every few seconds, so a run that felt easy at the start becomes punishing without any new obstacle types.",
      "This is the kind of game where your high score grows in jumps, not smoothly. Most players plateau at a speed for a while, then break through once they stop looking at the character and start reading the next few obstacles ahead.",
    ],
    howToPlay: [
      "Tap or press space to jump.",
      "Hold the button for a longer jump; release early for a short hop.",
      "Each obstacle you clear adds to your distance score.",
    ],
    tips: [
      "Look at the obstacle two ahead, not the one you are about to clear. Reaction time is the first thing to fail at high speed.",
      "Short-hop low obstacles. A full jump wastes airtime and can put you on top of the next spike.",
      "When the speed jumps, breathe out. Tension in your hand makes the next dozen jumps late.",
      "If you die three times in a row, stop. Rested reflexes beat angry ones.",
    ],
    updatedAt: "2026-12-05",
  },
  "reflex-grid": {
    summary:
      "Play Reflex Grid free online — a reaction-test game on a lit grid. How the timer works, a quick way to warm up, and what a 'good' score looks like.",
    overview: [
      "Reflex Grid is a reaction tester: squares light up around a grid and you tap them as fast as you can. Each round is short and the score is simple — how many you hit before the timer runs out.",
      "Reaction time is mostly fixed — around 200–250 milliseconds for most adults — but your movement time (how fast your hand reaches the target) can improve a lot with practice. That is really what this game trains.",
    ],
    howToPlay: [
      "Watch the grid.",
      "Tap each lit square as soon as it appears.",
      "Keep going until the timer ends.",
    ],
    tips: [
      "Hover your pointer (or finger) near the centre of the grid between taps. The travel distance to any square is roughly equal from the middle.",
      "Do not look at the square you just hit; look at the whole grid so your eye catches the next one anywhere.",
      "Breathe steadily. Holding your breath tightens the arm and slows your taps.",
      "A warm-up run of 10 seconds before the scored run is worth 10% to your score.",
    ],
    updatedAt: "2026-12-05",
  },
  "idle-space-miner-tycoon": {
    summary:
      "Play Idle Space Miner Tycoon free online. How idle multipliers work, the first three upgrades to prioritise, and a prestige timing rule.",
    overview: [
      "Idle Space Miner is an idle tycoon game: you own a space mining operation, hire workers and ships, and upgrade them to produce resources faster. The game keeps going when the tab is in the background, so progress accumulates even when you are not playing.",
      "Like all idle games, the economy is exponential — each upgrade is a multiplier, so one 'small' upgrade late in the game is worth more than every upgrade before it combined. The whole art is choosing which multiplier to buy next.",
    ],
    howToPlay: [
      "Tap to mine resources manually at the start.",
      "Hire miners that keep mining while you wait.",
      "Spend income on upgrades that multiply output.",
      "Prestige (reset for a bonus) when upgrades start to feel slow.",
    ],
    tips: [
      "Early on, upgrade the first miner until the next upgrade costs more than two minutes of its income.",
      "Hire a new miner every time you can afford one — more income streams compound faster than one maxed stream.",
      "Buy any manager (automation) upgrade as soon as it appears. Idle games are about reducing the number of taps per upgrade.",
      "Prestige when a new prestige costs less time to reach than your current run has taken.",
    ],
    updatedAt: "2026-12-05",
  },
  "word-search-universe-easter": {
    summary:
      "Play Word Search Universe: Easter free online. How to scan a word grid fast, prefix tricks, and spotting diagonal and backward words.",
    overview: [
      "Word Search Universe is a word-search puzzle with an Easter-themed word list. Letters are arranged in a grid and the words from the list are hidden horizontally, vertically, diagonally, and sometimes backwards. Click the first and last letter of a found word to mark it.",
      "Word searches reward a scanning technique more than vocabulary. Most of the words come from the clue list, so the challenge is in finding them on the grid, not knowing them.",
    ],
    howToPlay: [
      "Pick a word from the list.",
      "Scan the grid for its first letter, then its second.",
      "Click the first letter and drag to the last to mark the word.",
      "Keep going until every word in the list is found.",
    ],
    tips: [
      "Hunt for the rarest letter in a word first — J, Q, X and Z occur rarely and jump out of a grid.",
      "Read the grid in slow columns, not wide rows. The eye picks up vertical words most easily that way.",
      "Check the diagonals once you have swept the rows. Half of 'impossible to find' words are diagonal.",
      "If a word is still hiding, try it backwards. Long words are often placed in reverse in harder puzzles.",
    ],
    updatedAt: "2026-12-05",
  },
  "music-tile-game": {
    summary:
      "Play Music Tile Game free online — a Piano Tiles style rhythm game. Controls, why you should never hit the white tiles, and improving your BPM.",
    overview: [
      "Music Tile Game is a rhythm game in the Piano Tiles lineage: four columns scroll upward and black tiles appear to a backing track. Tap each black tile before it reaches the bottom; miss a tile or tap a white one and the run ends.",
      "The tiles are synced to the beat, so after a few seconds you can play by feel rather than by sight. The best players are listening, not watching.",
    ],
    howToPlay: [
      "Tap each black tile with your finger (or click with the mouse) before it falls off the screen.",
      "Four columns scroll in parallel; tap the right column for each tile.",
      "Never tap a blank (white) tile — it ends the run.",
      "Harder songs introduce double tiles (two columns at once) and long-hold tiles.",
    ],
    tips: [
      "Use two fingers (or two mouse hands). One finger cannot cover opposite columns fast enough on expert songs.",
      "Listen to the song for five seconds before starting — you will tap in time naturally once the melody is in your head.",
      "On long-hold tiles, release at the exact end of the hold marker. Early releases count as misses.",
      "If your runs always die at the same second of a song, that is where a tempo change happens — practice the first 10 seconds of the chorus apart from the rest.",
    ],
    updatedAt: "2026-12-05",
  },
  "pop-frenzy-cannon-blast": {
    summary:
      "Play Pop Frenzy: Cannon Blast free online — a bubble shooter with a cannon. Angle shots, wall bounces, and clearing a near-stuck board.",
    overview: [
      "Pop Frenzy: Cannon Blast is a cannon-based bubble shooter. Aim a cannon at the ceiling of bubbles, match three or more of the same colour, and keep the ceiling from reaching the bottom.",
      "The cannon adds a twist over classic Puzzle Bobble: your angle is continuous, not snapped to a grid, which makes bank shots off the side walls more precise.",
    ],
    howToPlay: [
      "Move the mouse (or drag) to aim the cannon.",
      "Click or tap to fire.",
      "Match three or more of the same colour to pop them.",
      "Clear bubbles before the ceiling descends past the bottom line.",
    ],
    tips: [
      "Bank off the walls to hit gaps you cannot see a direct line to. The angle of entry equals the angle of exit.",
      "Hit the top of a cluster, not the middle. Pops at the top disconnect larger groups below.",
      "Look at the next bubble in the chamber. If the current shot and the next are the same colour, plan both as one move.",
      "If the ceiling is low, fire into the biggest same-colour cluster — one pop then does the most work.",
    ],
    updatedAt: "2026-12-05",
  },
  "torn-pieces": {
    summary:
      "Play Torn Pieces free online — a drag-and-drop jigsaw. Sorting the pieces, where to start, and a few tricks that cut solve time in half.",
    overview: [
      "Torn Pieces is a browser jigsaw game: pieces of a single image appear in a pile and you drag each one onto the correct spot of the outline. There is no cutting, no rotation — the pieces are oriented correctly, and you only need to place them.",
      "Because there is no rotation, this is more a pattern-matching exercise than a true jigsaw. The best route is to sort by colour, place the edges, and fill the middle last.",
    ],
    howToPlay: [
      "Drag a piece from the pile to its matching spot on the outline.",
      "A piece snaps into place when it is close enough.",
      "Place every piece to complete the picture.",
    ],
    tips: [
      "Place the four corners first — they can only go in one spot each, and they give you the frame.",
      "Do the edges before the middle. The straight sides narrow the search.",
      "Group the loose pieces by colour before placing anything. Finding a blue piece is faster than finding 'the one that goes here'.",
      "When two pieces look identical, trust the shape, not the colour — pattern repeats in the image often use the same colour on different shapes.",
    ],
    updatedAt: "2026-12-05",
  },
  "color-spin-puzzle": {
    summary:
      "Play Color Spin Puzzle free online — a timing arcade game with a spinning ring. How colour-matching works, and a focus trick for high scores.",
    overview: [
      "Color Spin Puzzle (sometimes called Color Switch) is a simple timing arcade: a ball bounces upward, and it can only pass through a rotating ring if it hits a section the same colour as the ball itself. The ball changes colour between rings, so you cannot just memorise one strategy.",
      "One input (tap to bounce), continuous challenge, score climbs as long as you survive. The game plateaus you quickly, then opens up once you stop watching the ball and start watching the next obstacle up.",
    ],
    howToPlay: [
      "Tap or click to make the ball bounce upward.",
      "The ball can only pass through sections of the spinning ring that match its current colour.",
      "Hit a colour star to change the ball's colour.",
      "Score keeps climbing as long as you survive.",
    ],
    tips: [
      "Look at the next ring up, not the one the ball is about to enter. By the time the ring is in front of the ball, it is too late to adjust.",
      "Count the taps, do not freestyle. One tap-per-beat rhythm beats irregular panic taps.",
      "If the ring is spinning fast, wait a half-beat before tapping. One moment of patience saves a run that would otherwise end on a near-miss.",
      "Ignore the score — focus on surviving the next obstacle. The number takes care of itself.",
    ],
    updatedAt: "2026-12-05",
  },
};

export function getGameGuide(slug: string): GameGuide | undefined {
  return GAME_GUIDES[slug];
}
