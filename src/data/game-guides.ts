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
};

export function getGameGuide(slug: string): GameGuide | undefined {
  return GAME_GUIDES[slug];
}
