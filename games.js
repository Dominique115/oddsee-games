// Maintainers mark reviewed games with userTested: true.
const CATEGORIES = [
  { id: "all", label: "All", icon: "✨" },
  { id: "tested", label: "User tested", icon: "✓" },
  { id: "science", label: "Natural Science", icon: "🔬" },
  { id: "math", label: "Mathematical Logic", icon: "🧩" },
  { id: "social", label: "Social Learning", icon: "🤝" },
  { id: "story", label: "Storytelling", icon: "📖" },
  { id: "emotion", label: "Emotional Learning", icon: "💛" },
  { id: "literacy", label: "Literacy Learning", icon: "📚" },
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
    "userTested": true,
    "topics": [
      "social"
    ]
  },
  {
    "number": 2,
    "id": "maker-space",
    "title": "Maker Space Game",
    "url": "https://tellpop.pages.dev/maker-space/",
    "emoji": "🪞",
    "image": "assets/makerspace-game.png",
    "players": "1 player",
    "keywords": "创客空间 makerspace",
    "topics": [
      "math"
    ]
  },
  {
    "number": 3,
    "id": "atom-blocks",
    "title": "Atom Blocks",
    "url": "https://tellpop.pages.dev/atom-blocks/",
    "emoji": "⚛️",
    "image": "assets/atom-blocks.jpg",
    "topics": [
      "science"
    ]
  },
  {
    "number": 4,
    "id": "black-hole-detective",
    "title": "Black Hole Detective",
    "url": "https://tellpop.pages.dev/black-hole-detective/",
    "emoji": "🔭",
    "image": "assets/black-hole-detective.jpg",
    "topics": [
      "science"
    ]
  },
  {
    "number": 5,
    "id": "chalk-hopscotch",
    "title": "粉笔跳房子",
    "url": "https://tellpop.pages.dev/chalk-hopscotch/",
    "emoji": "🖍️",
    "image": "assets/chalk-hopscotch.jpg",
    "topics": [
      "math"
    ]
  },
  {
    "number": 6,
    "id": "chord-moods",
    "title": "Chord Moods",
    "url": "https://tellpop.pages.dev/chord-moods/",
    "emoji": "🎵",
    "image": "assets/chord-moods.jpg",
    "topics": [
      "emotion"
    ]
  },
  {
    "number": 7,
    "id": "code-with-bolt",
    "title": "Code with Bolt",
    "url": "https://tellpop.pages.dev/code-with-bolt/",
    "emoji": "🤖",
    "image": "assets/code-with-bolt.jpg",
    "topics": [
      "math"
    ]
  },
  {
    "number": 8,
    "id": "coin-and-dice-world-tour",
    "title": "Coin & Dice World Tour",
    "url": "https://tellpop.pages.dev/coin-and-dice-world-tour/",
    "emoji": "🎲",
    "image": "assets/coin-and-dice-world-tour.jpg",
    "topics": [
      "math"
    ]
  },
  {
    "number": 9,
    "id": "eight-arcminutes",
    "title": "Eight Arcminutes",
    "url": "https://tellpop.pages.dev/eight-arcminutes/",
    "emoji": "🔭",
    "image": "assets/eight-arcminutes.jpg",
    "topics": [
      "science",
      "math"
    ]
  },
  {
    "number": 10,
    "id": "evidence-of-time",
    "title": "时间的证据 Evidence of Time",
    "url": "https://tellpop.pages.dev/evidence-of-time/",
    "emoji": "⏳",
    "image": "assets/evidence-of-time.jpg",
    "topics": [
      "science"
    ]
  },
  {
    "number": 11,
    "id": "gravity-planet",
    "title": "Gravity Planet",
    "url": "https://tellpop.pages.dev/gravity-planet/",
    "emoji": "🪐",
    "image": "assets/gravity-planet.jpg",
    "topics": [
      "science"
    ]
  },
  {
    "number": 12,
    "id": "harbor-of-halia",
    "title": "Harbor of Halia",
    "url": "https://tellpop.pages.dev/harbor-of-halia/",
    "emoji": "⚓",
    "image": "assets/harbor-of-halia.jpg",
    "topics": [
      "social",
      "story"
    ]
  },
  {
    "number": 13,
    "id": "help-me",
    "title": "帮帮我！",
    "url": "https://tellpop.pages.dev/help-me/",
    "emoji": "🆘",
    "image": "assets/help-me.jpg",
    "topics": [
      "social",
      "emotion"
    ]
  },
  {
    "number": 14,
    "id": "hidden-black-hole-hunt",
    "title": "Hidden Black Hole Hunt",
    "url": "https://tellpop.pages.dev/hidden-black-hole-hunt/",
    "emoji": "🌌",
    "image": "assets/hidden-black-hole-hunt.jpg",
    "topics": [
      "science"
    ]
  },
  {
    "number": 15,
    "id": "ink-and-treason",
    "title": "Ink and Treason",
    "url": "https://tellpop.pages.dev/ink-and-treason/",
    "emoji": "🖋️",
    "image": "assets/ink-and-treason.jpg",
    "topics": [
      "story",
      "literacy"
    ]
  },
  {
    "number": 16,
    "id": "little-engineers-workshop",
    "title": "Little Engineers Workshop",
    "url": "https://tellpop.pages.dev/little-engineers-workshop/",
    "emoji": "🛠️",
    "image": "assets/little-engineers-workshop.jpg",
    "topics": [
      "math"
    ]
  },
  {
    "number": 17,
    "id": "love-spectrum",
    "title": "Love Spectrum",
    "url": "https://tellpop.pages.dev/love-spectrum/",
    "emoji": "❤️",
    "image": "assets/love-spectrum.jpg",
    "topics": [
      "emotion"
    ]
  },
  {
    "number": 18,
    "id": "open-sesame",
    "title": "芝麻开门",
    "url": "https://tellpop.pages.dev/open-sesame/",
    "emoji": "🔑",
    "image": "assets/open-sesame.jpg",
    "topics": [
      "story",
      "literacy"
    ]
  },
  {
    "number": 19,
    "id": "other-eyes",
    "title": "Other Eyes",
    "url": "https://tellpop.pages.dev/other-eyes/",
    "emoji": "👀",
    "image": "assets/other-eyes.jpg",
    "topics": [
      "social",
      "emotion"
    ]
  },
  {
    "number": 20,
    "id": "pandas-family",
    "title": "Panda's Family",
    "url": "https://tellpop.pages.dev/pandas-family/",
    "emoji": "🐼",
    "image": "assets/pandas-family.jpg",
    "topics": [
      "social"
    ]
  },
  {
    "number": 21,
    "id": "phoneme-piano",
    "title": "音素钢琴 /a/",
    "url": "https://tellpop.pages.dev/phoneme-piano/",
    "emoji": "🎹",
    "image": "assets/phoneme-piano.jpg",
    "topics": [
      "literacy"
    ]
  },
  {
    "number": 22,
    "id": "phoneme-zoo",
    "title": "音素动物园",
    "url": "https://tellpop.pages.dev/phoneme-zoo/",
    "emoji": "🦁",
    "image": "assets/phoneme-zoo.jpg",
    "topics": [
      "literacy"
    ]
  },
  {
    "number": 23,
    "id": "pip-and-friends",
    "title": "Pip 和朋友们",
    "url": "https://tellpop.pages.dev/pip-and-friends/",
    "emoji": "🧑‍🤝‍🧑",
    "image": "assets/pip-and-friends.jpg",
    "topics": [
      "social",
      "story"
    ]
  },
  {
    "number": 24,
    "id": "pip-day-1",
    "title": "Pip 第 1 天",
    "url": "https://tellpop.pages.dev/pip-day-1/",
    "emoji": "🗓️",
    "image": "assets/pip-day-1.jpg",
    "topics": [
      "social",
      "story"
    ]
  },
  {
    "number": 25,
    "id": "pip-fire-station",
    "title": "Pip's Fire Station",
    "url": "https://tellpop.pages.dev/pip-fire-station/",
    "emoji": "🚒",
    "image": "assets/pip-fire-station.jpg",
    "topics": [
      "social"
    ]
  },
  {
    "number": 26,
    "id": "pipe-park",
    "title": "管道乐园",
    "url": "https://tellpop.pages.dev/pipe-park/",
    "emoji": "🧩",
    "image": "assets/pipe-park.jpg",
    "topics": [
      "science",
      "math"
    ]
  },
  {
    "number": 27,
    "id": "platypus-gene-lab",
    "title": "鸭嘴兽基因工坊",
    "url": "https://tellpop.pages.dev/platypus-gene-lab/",
    "emoji": "🦆",
    "image": "assets/platypus-gene-lab.jpg",
    "topics": [
      "science"
    ]
  },
  {
    "number": 28,
    "id": "puff-island-post",
    "title": "Puff Island Post",
    "url": "https://tellpop.pages.dev/puff-island-post/",
    "emoji": "📫",
    "image": "assets/puff-island-post.jpg",
    "topics": [
      "social",
      "story",
      "literacy"
    ]
  },
  {
    "number": 29,
    "id": "rain-with-alice",
    "title": "Rain with Alice",
    "url": "https://tellpop.pages.dev/rain-with-alice/",
    "emoji": "🌧️",
    "image": "assets/rain-with-alice.jpg",
    "topics": [
      "science"
    ]
  },
  {
    "number": 30,
    "id": "rainbow-lab",
    "title": "Rainbow Lab",
    "url": "https://tellpop.pages.dev/rainbow-lab/",
    "emoji": "🌈",
    "image": "assets/rainbow-lab.jpg",
    "topics": [
      "science"
    ]
  },
  {
    "number": 31,
    "id": "snuggle-questions",
    "title": "Snuggle Questions",
    "url": "https://tellpop.pages.dev/snuggle-questions/",
    "emoji": "💬",
    "image": "assets/snuggle-questions.jpg",
    "topics": [
      "social",
      "emotion"
    ]
  },
  {
    "number": 32,
    "id": "the-brut-continued",
    "title": "The Brut, Continued",
    "url": "https://tellpop.pages.dev/the-brut-continued/",
    "emoji": "📖",
    "image": "assets/the-brut-continued.jpg",
    "topics": [
      "story",
      "literacy"
    ]
  },
  {
    "number": 33,
    "id": "tower-talk",
    "title": "Tower Talk",
    "url": "https://tellpop.pages.dev/tower-talk/",
    "emoji": "🗼",
    "image": "assets/tower-talk.jpg",
    "topics": [
      "social"
    ]
  },
  {
    "number": 34,
    "id": "what-is-religion",
    "title": "What Is Religion",
    "url": "https://tellpop.pages.dev/what-is-religion/",
    "emoji": "🌍",
    "image": "assets/what-is-religion.jpg",
    "topics": [
      "social"
    ]
  },
  {
    "number": 35,
    "id": "who-am-i-mirror",
    "title": "我是谁 小镜子",
    "url": "https://tellpop.pages.dev/who-am-i-mirror/",
    "emoji": "🪞",
    "image": "assets/who-am-i-mirror.jpg",
    "topics": [
      "emotion"
    ]
  },
  {
    "number": 36,
    "id": "who-sits-where",
    "title": "Who Sits Where",
    "url": "https://tellpop.pages.dev/who-sits-where/",
    "emoji": "🪑",
    "image": "assets/who-sits-where.jpg",
    "topics": [
      "math",
      "social"
    ]
  },
  {
    "number": 37,
    "id": "whos-in-the-dark",
    "title": "Who's in the Dark?",
    "url": "https://tellpop.pages.dev/whos-in-the-dark/",
    "emoji": "🔦",
    "image": "assets/whos-in-the-dark.jpg",
    "topics": [
      "emotion"
    ]
  }
];
