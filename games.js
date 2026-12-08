// Add new minigames here. Images are optional and fall back to emoji artwork.
const CATEGORIES = [
  { id: "all", label: "All", icon: "✨" },
  { id: "learn", label: "Learn", icon: "📚" },
  { id: "create", label: "Create", icon: "🛠️" },
  { id: "puzzle", label: "Puzzle", icon: "🧩" },
  { id: "challenge", label: "Challenge", icon: "⚡" },
];

const GAMES = [
  {
    id: "pip-kitchen",
    title: "Pip's Kitchen",
    players: "1–2 players",
    category: "learn",
    url: "https://nl-source.github.io/pip-kitchen/",
    image: "assets/pip-kitchen.png",
    accent: "#f59e0b",
    bgGradient: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
    emoji: "🍳",
    badge: "Learn · Cook · Serve",
  },
  {
    id: "maker-space",
    title: "Makerspace Game",
    players: "1 player",
    category: "create",
    url: "https://nl-source.github.io/Makerspace-Game/",
    image: "assets/makerspace-game.png",
    accent: "#0ea5e9",
    bgGradient: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
    emoji: "🪵",
    badge: "Make · Build · Explore",
  },
];
