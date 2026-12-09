// Maintainers mark reviewed games with userTested: true.
const CATEGORIES = [
  { id: "all", label: "All", icon: "✨" },
  { id: "tested", label: "User tested", icon: "✓" },
];

const GAMES = [
  {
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
    "id": "atom-blocks",
    "title": "Atom Blocks",
    "url": "https://tellpop.pages.dev/atom-blocks/",
    "emoji": "⚛️"
  },
  {
    "id": "black-hole-detective",
    "title": "Black Hole Detective",
    "url": "https://tellpop.pages.dev/black-hole-detective/",
    "emoji": "🔭"
  },
  {
    "id": "chalk-hopscotch",
    "title": "粉笔跳房子",
    "url": "https://tellpop.pages.dev/chalk-hopscotch/",
    "emoji": "🖍️"
  },
  {
    "id": "chord-moods",
    "title": "Chord Moods",
    "url": "https://tellpop.pages.dev/chord-moods/",
    "emoji": "🎵"
  },
  {
    "id": "code-with-bolt",
    "title": "Code with Bolt",
    "url": "https://tellpop.pages.dev/code-with-bolt/",
    "emoji": "🤖"
  },
  {
    "id": "coin-and-dice-world-tour",
    "title": "Coin & Dice World Tour",
    "url": "https://tellpop.pages.dev/coin-and-dice-world-tour/",
    "emoji": "🎲"
  },
  {
    "id": "eight-arcminutes",
    "title": "Eight Arcminutes",
    "url": "https://tellpop.pages.dev/eight-arcminutes/",
    "emoji": "🔭"
  },
  {
    "id": "evidence-of-time",
    "title": "时间的证据 Evidence of Time",
    "url": "https://tellpop.pages.dev/evidence-of-time/",
    "emoji": "⏳"
  },
  {
    "id": "gravity-planet",
    "title": "Gravity Planet",
    "url": "https://tellpop.pages.dev/gravity-planet/",
    "emoji": "🪐"
  },
  {
    "id": "harbor-of-halia",
    "title": "Harbor of Halia",
    "url": "https://tellpop.pages.dev/harbor-of-halia/",
    "emoji": "⚓"
  },
  {
    "id": "help-me",
    "title": "帮帮我！",
    "url": "https://tellpop.pages.dev/help-me/",
    "emoji": "🆘"
  },
  {
    "id": "hidden-black-hole-hunt",
    "title": "Hidden Black Hole Hunt",
    "url": "https://tellpop.pages.dev/hidden-black-hole-hunt/",
    "emoji": "🌌"
  },
  {
    "id": "ink-and-treason",
    "title": "Ink and Treason",
    "url": "https://tellpop.pages.dev/ink-and-treason/",
    "emoji": "🖋️"
  },
  {
    "id": "little-engineers-workshop",
    "title": "Little Engineers Workshop",
    "url": "https://tellpop.pages.dev/little-engineers-workshop/",
    "emoji": "🛠️"
  },
  {
    "id": "love-spectrum",
    "title": "Love Spectrum",
    "url": "https://tellpop.pages.dev/love-spectrum/",
    "emoji": "❤️"
  },
  {
    "id": "maker-space",
    "title": "Maker Space 创客空间",
    "url": "https://tellpop.pages.dev/maker-space/",
    "emoji": "🪞",
    "image": "assets/makerspace-game.png",
    "players": "1 player"
  },
  {
    "id": "open-sesame",
    "title": "芝麻开门",
    "url": "https://tellpop.pages.dev/open-sesame/",
    "emoji": "🔑"
  },
  {
    "id": "other-eyes",
    "title": "Other Eyes",
    "url": "https://tellpop.pages.dev/other-eyes/",
    "emoji": "👀"
  },
  {
    "id": "pandas-family",
    "title": "Panda's Family",
    "url": "https://tellpop.pages.dev/pandas-family/",
    "emoji": "🐼"
  },
  {
    "id": "phoneme-piano",
    "title": "音素钢琴 /a/",
    "url": "https://tellpop.pages.dev/phoneme-piano/",
    "emoji": "🎹"
  },
  {
    "id": "phoneme-zoo",
    "title": "音素动物园",
    "url": "https://tellpop.pages.dev/phoneme-zoo/",
    "emoji": "🦁"
  },
  {
    "id": "pip-and-friends",
    "title": "Pip 和朋友们",
    "url": "https://tellpop.pages.dev/pip-and-friends/",
    "emoji": "🧑‍🤝‍🧑"
  },
  {
    "id": "pip-day-1",
    "title": "Pip 第 1 天",
    "url": "https://tellpop.pages.dev/pip-day-1/",
    "emoji": "🗓️"
  },
  {
    "id": "pip-fire-station",
    "title": "Pip's Fire Station",
    "url": "https://tellpop.pages.dev/pip-fire-station/",
    "emoji": "🚒"
  },
  {
    "id": "pipe-park",
    "title": "管道乐园",
    "url": "https://tellpop.pages.dev/pipe-park/",
    "emoji": "🧩"
  },
  {
    "id": "platypus-gene-lab",
    "title": "鸭嘴兽基因工坊",
    "url": "https://tellpop.pages.dev/platypus-gene-lab/",
    "emoji": "🦆"
  },
  {
    "id": "puff-island-post",
    "title": "Puff Island Post",
    "url": "https://tellpop.pages.dev/puff-island-post/",
    "emoji": "📫"
  },
  {
    "id": "rain-with-alice",
    "title": "Rain with Alice",
    "url": "https://tellpop.pages.dev/rain-with-alice/",
    "emoji": "🌧️"
  },
  {
    "id": "rainbow-lab",
    "title": "Rainbow Lab",
    "url": "https://tellpop.pages.dev/rainbow-lab/",
    "emoji": "🌈"
  },
  {
    "id": "snuggle-questions",
    "title": "Snuggle Questions",
    "url": "https://tellpop.pages.dev/snuggle-questions/",
    "emoji": "💬"
  },
  {
    "id": "the-brut-continued",
    "title": "The Brut, Continued",
    "url": "https://tellpop.pages.dev/the-brut-continued/",
    "emoji": "📖"
  },
  {
    "id": "tower-talk",
    "title": "Tower Talk",
    "url": "https://tellpop.pages.dev/tower-talk/",
    "emoji": "🗼"
  },
  {
    "id": "what-is-religion",
    "title": "What Is Religion",
    "url": "https://tellpop.pages.dev/what-is-religion/",
    "emoji": "🌍"
  },
  {
    "id": "who-am-i-mirror",
    "title": "我是谁 小镜子",
    "url": "https://tellpop.pages.dev/who-am-i-mirror/",
    "emoji": "🪞"
  },
  {
    "id": "who-sits-where",
    "title": "Who Sits Where",
    "url": "https://tellpop.pages.dev/who-sits-where/",
    "emoji": "🪑"
  },
  {
    "id": "whos-in-the-dark",
    "title": "Who's in the Dark?",
    "url": "https://tellpop.pages.dev/whos-in-the-dark/",
    "emoji": "🔦"
  }
];
