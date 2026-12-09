// Maintainers mark reviewed games with userTested: true.
const CATEGORIES = [
  { id: "all", label: "All", icon: "✨" },
  { id: "tested", label: "User tested", icon: "✓" },
];

// Numbers are permanent. Assign the next unused number when adding a game.
const GAMES = [
  {
    "number": 1,
    "id": "pip-kitchen",
    "title": "Pip's Kitchen",
    "url": "https://tellpop.pages.dev/pip-kitchen/",
    "emoji": "🍳",
    "keywords": "厨房 cooking cook food restaurant",
    "image": "assets/pip-kitchen.png",
    "players": "1–2 players",
    "userTested": true
  },
  {
    "number": 2,
    "id": "maker-space",
    "title": "Maker Space Game",
    "url": "https://tellpop.pages.dev/maker-space/",
    "emoji": "🪞",
    "image": "assets/makerspace-game.png",
    "players": "1 player",
    "keywords": "创客空间 makerspace"
  },
  {
    "number": 3,
    "id": "atom-blocks",
    "title": "Atom Blocks",
    "url": "https://tellpop.pages.dev/atom-blocks/",
    "emoji": "⚛️",
    "image": "assets/atom-blocks.jpg"
  },
  {
    "number": 4,
    "id": "black-hole-detective",
    "title": "Black Hole Detective",
    "url": "https://tellpop.pages.dev/black-hole-detective/",
    "emoji": "🔭",
    "image": "assets/black-hole-detective.jpg"
  },
  {
    "number": 5,
    "id": "chalk-hopscotch",
    "title": "粉笔跳房子",
    "url": "https://tellpop.pages.dev/chalk-hopscotch/",
    "emoji": "🖍️",
    "image": "assets/chalk-hopscotch.jpg"
  },
  {
    "number": 6,
    "id": "chord-moods",
    "title": "Chord Moods",
    "url": "https://tellpop.pages.dev/chord-moods/",
    "emoji": "🎵",
    "image": "assets/chord-moods.jpg"
  },
  {
    "number": 7,
    "id": "code-with-bolt",
    "title": "Code with Bolt",
    "url": "https://tellpop.pages.dev/code-with-bolt/",
    "emoji": "🤖",
    "image": "assets/code-with-bolt.jpg"
  },
  {
    "number": 8,
    "id": "coin-and-dice-world-tour",
    "title": "Coin & Dice World Tour",
    "url": "https://tellpop.pages.dev/coin-and-dice-world-tour/",
    "emoji": "🎲",
    "image": "assets/coin-and-dice-world-tour.jpg"
  },
  {
    "number": 9,
    "id": "eight-arcminutes",
    "title": "Eight Arcminutes",
    "url": "https://tellpop.pages.dev/eight-arcminutes/",
    "emoji": "🔭",
    "image": "assets/eight-arcminutes.jpg"
  },
  {
    "number": 10,
    "id": "evidence-of-time",
    "title": "时间的证据 Evidence of Time",
    "url": "https://tellpop.pages.dev/evidence-of-time/",
    "emoji": "⏳",
    "image": "assets/evidence-of-time.jpg"
  },
  {
    "number": 11,
    "id": "gravity-planet",
    "title": "Gravity Planet",
    "url": "https://tellpop.pages.dev/gravity-planet/",
    "emoji": "🪐",
    "image": "assets/gravity-planet.jpg"
  },
  {
    "number": 12,
    "id": "harbor-of-halia",
    "title": "Harbor of Halia",
    "url": "https://tellpop.pages.dev/harbor-of-halia/",
    "emoji": "⚓",
    "image": "assets/harbor-of-halia.jpg"
  },
  {
    "number": 13,
    "id": "help-me",
    "title": "帮帮我！",
    "url": "https://tellpop.pages.dev/help-me/",
    "emoji": "🆘",
    "image": "assets/help-me.jpg"
  },
  {
    "number": 14,
    "id": "hidden-black-hole-hunt",
    "title": "Hidden Black Hole Hunt",
    "url": "https://tellpop.pages.dev/hidden-black-hole-hunt/",
    "emoji": "🌌",
    "image": "assets/hidden-black-hole-hunt.jpg"
  },
  {
    "number": 15,
    "id": "ink-and-treason",
    "title": "Ink and Treason",
    "url": "https://tellpop.pages.dev/ink-and-treason/",
    "emoji": "🖋️",
    "image": "assets/ink-and-treason.jpg"
  },
  {
    "number": 16,
    "id": "little-engineers-workshop",
    "title": "Little Engineers Workshop",
    "url": "https://tellpop.pages.dev/little-engineers-workshop/",
    "emoji": "🛠️",
    "image": "assets/little-engineers-workshop.jpg"
  },
  {
    "number": 17,
    "id": "love-spectrum",
    "title": "Love Spectrum",
    "url": "https://tellpop.pages.dev/love-spectrum/",
    "emoji": "❤️",
    "image": "assets/love-spectrum.jpg"
  },
  {
    "number": 18,
    "id": "open-sesame",
    "title": "芝麻开门",
    "url": "https://tellpop.pages.dev/open-sesame/",
    "emoji": "🔑",
    "image": "assets/open-sesame.jpg"
  },
  {
    "number": 19,
    "id": "other-eyes",
    "title": "Other Eyes",
    "url": "https://tellpop.pages.dev/other-eyes/",
    "emoji": "👀",
    "image": "assets/other-eyes.jpg"
  },
  {
    "number": 20,
    "id": "pandas-family",
    "title": "Panda's Family",
    "url": "https://tellpop.pages.dev/pandas-family/",
    "emoji": "🐼",
    "image": "assets/pandas-family.jpg"
  },
  {
    "number": 21,
    "id": "phoneme-piano",
    "title": "音素钢琴 /a/",
    "url": "https://tellpop.pages.dev/phoneme-piano/",
    "emoji": "🎹",
    "image": "assets/phoneme-piano.jpg"
  },
  {
    "number": 22,
    "id": "phoneme-zoo",
    "title": "音素动物园",
    "url": "https://tellpop.pages.dev/phoneme-zoo/",
    "emoji": "🦁",
    "image": "assets/phoneme-zoo.jpg"
  },
  {
    "number": 23,
    "id": "pip-and-friends",
    "title": "Pip 和朋友们",
    "url": "https://tellpop.pages.dev/pip-and-friends/",
    "emoji": "🧑‍🤝‍🧑",
    "image": "assets/pip-and-friends.jpg"
  },
  {
    "number": 24,
    "id": "pip-day-1",
    "title": "Pip 第 1 天",
    "url": "https://tellpop.pages.dev/pip-day-1/",
    "emoji": "🗓️",
    "image": "assets/pip-day-1.jpg"
  },
  {
    "number": 25,
    "id": "pip-fire-station",
    "title": "Pip's Fire Station",
    "url": "https://tellpop.pages.dev/pip-fire-station/",
    "emoji": "🚒",
    "image": "assets/pip-fire-station.jpg"
  },
  {
    "number": 26,
    "id": "pipe-park",
    "title": "管道乐园",
    "url": "https://tellpop.pages.dev/pipe-park/",
    "emoji": "🧩",
    "image": "assets/pipe-park.jpg"
  },
  {
    "number": 27,
    "id": "platypus-gene-lab",
    "title": "鸭嘴兽基因工坊",
    "url": "https://tellpop.pages.dev/platypus-gene-lab/",
    "emoji": "🦆",
    "image": "assets/platypus-gene-lab.jpg"
  },
  {
    "number": 28,
    "id": "puff-island-post",
    "title": "Puff Island Post",
    "url": "https://tellpop.pages.dev/puff-island-post/",
    "emoji": "📫",
    "image": "assets/puff-island-post.jpg"
  },
  {
    "number": 29,
    "id": "rain-with-alice",
    "title": "Rain with Alice",
    "url": "https://tellpop.pages.dev/rain-with-alice/",
    "emoji": "🌧️",
    "image": "assets/rain-with-alice.jpg"
  },
  {
    "number": 30,
    "id": "rainbow-lab",
    "title": "Rainbow Lab",
    "url": "https://tellpop.pages.dev/rainbow-lab/",
    "emoji": "🌈",
    "image": "assets/rainbow-lab.jpg"
  },
  {
    "number": 31,
    "id": "snuggle-questions",
    "title": "Snuggle Questions",
    "url": "https://tellpop.pages.dev/snuggle-questions/",
    "emoji": "💬",
    "image": "assets/snuggle-questions.jpg"
  },
  {
    "number": 32,
    "id": "the-brut-continued",
    "title": "The Brut, Continued",
    "url": "https://tellpop.pages.dev/the-brut-continued/",
    "emoji": "📖",
    "image": "assets/the-brut-continued.jpg"
  },
  {
    "number": 33,
    "id": "tower-talk",
    "title": "Tower Talk",
    "url": "https://tellpop.pages.dev/tower-talk/",
    "emoji": "🗼",
    "image": "assets/tower-talk.jpg"
  },
  {
    "number": 34,
    "id": "what-is-religion",
    "title": "What Is Religion",
    "url": "https://tellpop.pages.dev/what-is-religion/",
    "emoji": "🌍",
    "image": "assets/what-is-religion.jpg"
  },
  {
    "number": 35,
    "id": "who-am-i-mirror",
    "title": "我是谁 小镜子",
    "url": "https://tellpop.pages.dev/who-am-i-mirror/",
    "emoji": "🪞",
    "image": "assets/who-am-i-mirror.jpg"
  },
  {
    "number": 36,
    "id": "who-sits-where",
    "title": "Who Sits Where",
    "url": "https://tellpop.pages.dev/who-sits-where/",
    "emoji": "🪑",
    "image": "assets/who-sits-where.jpg"
  },
  {
    "number": 37,
    "id": "whos-in-the-dark",
    "title": "Who's in the Dark?",
    "url": "https://tellpop.pages.dev/whos-in-the-dark/",
    "emoji": "🔦",
    "image": "assets/whos-in-the-dark.jpg"
  }
];
