let activeCategory = "all";

const categoryBar = document.getElementById("categoryBar");
const gameGrid = document.getElementById("gameGrid");

const search = document.getElementById("gameSearch");
search.addEventListener("input", renderGames);

function matchesCategory(game, category) {
  if (category === "all") return true;
  if (category === "tested") return game.userTested === true;
  return game.topics?.includes(category) ?? false;
}

function getCategoryCount(categoryId) {
  return GAMES.filter((game) => matchesCategory(game, categoryId)).length;
}

function renderTabs() {
  categoryBar.replaceChildren();

  CATEGORIES.forEach((category) => {
    const button = document.createElement("button");
    button.className = "tab-btn";
    button.type = "button";
    button.classList.toggle("active", category.id === activeCategory);
    button.setAttribute(
      "aria-pressed",
      String(category.id === activeCategory),
    );

    const top = document.createElement("span");
    top.className = "tab-top";
    const icon = document.createElement("span");
    icon.className = "tab-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = category.icon;
    const count = document.createElement("span");
    count.textContent = String(getCategoryCount(category.id));
    top.append(icon, count);

    const label = document.createElement("span");
    label.className = "tab-label";
    label.textContent = category.label;
    button.append(top, label);

    button.addEventListener("click", () => {
      activeCategory = category.id;
      renderTabs();
      renderGames();
    });
    categoryBar.append(button);
  });
}

function createFallbackThumb(game) {
  const fallback = document.createElement("div");
  fallback.className = "thumb-fallback";
  fallback.style.background =
    game.bgGradient || "linear-gradient(135deg, #e2e8f0, #f1f5f9)";

  const emoji = document.createElement("span");
  emoji.className = "thumb-emoji";
  emoji.setAttribute("aria-hidden", "true");
  emoji.textContent = game.emoji || "🎮";
  fallback.append(emoji);

  if (game.badge) {
    const badge = document.createElement("span");
    badge.className = "thumb-badge";
    badge.textContent = game.badge;
    fallback.append(badge);
  }
  return fallback;
}

function createGameCard(game) {
  const card = document.createElement("a");
  card.className = "game-card";
  card.href = game.url;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.setAttribute("aria-label", `Play ${game.title}`);

  const thumb = document.createElement("div");
  thumb.className = "card-thumb";
  if (game.image) {
    const image = document.createElement("img");
    image.src = game.image;
    image.alt = "";
    image.loading = "lazy";
    image.onerror = () => {
      thumb.replaceChildren(createFallbackThumb(game));
    };
    thumb.append(image);
  } else {
    thumb.append(createFallbackThumb(game));
  }

  const info = document.createElement("div");
  info.className = "card-info";
  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = game.title;
  const meta = document.createElement("p");
  meta.className = "card-meta";
  const dash = document.createElement("span");
  dash.className = "meta-dash";
  dash.style.backgroundColor = game.accent || "#4a89e8";
  dash.setAttribute("aria-hidden", "true");
  const players = document.createElement("span");
  players.textContent = game.players || 'Play game ↗';
  meta.append(dash, players);
  const number = document.createElement("small");
  number.className = "game-number";
  number.textContent = "#" + String(game.number).padStart(3, "0");
  card.setAttribute("aria-label", number.textContent + " Play " + game.title);
  info.append(number, title, meta);

  card.append(thumb, info);
  return card;
}

function renderGames() {
  const query = search.value.trim().toLowerCase().split(/\s+/);
  const filteredGames = GAMES.filter((game) => {
    if (/^#?\d+$/.test(search.value.trim())) {
      return matchesCategory(game, activeCategory) && game.number === Number(search.value.trim().replace("#", ""));
    }
    const terms = [game.title, game.id.replaceAll("-", " "), game.keywords || ""].join(" ").toLowerCase();
    return matchesCategory(game, activeCategory) && query.every((word) => terms.includes(word));
  });

  gameGrid.replaceChildren();
  if (filteredGames.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-state";
    emptyState.textContent = "No matching games. Try another search or select All.";
    gameGrid.append(emptyState);
    return;
  }

  gameGrid.append(...filteredGames.map(createGameCard));
}

renderTabs();
renderGames();
