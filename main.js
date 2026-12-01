import { englishProjects, spanishProjects } from "./projects.js";

let language = "en";
const translate = (en, es) => language === "es" ? es : en;

const dialog = document.querySelector("#project-dialog");
let projectTrigger;

function renderProject(key) {
  const spanishProject = spanishProjects[key];
  const project = translate(englishProjects[key], spanishProject);
  dialog.querySelector("#dialog-label").textContent = project.label;
  dialog.querySelector("#dialog-title").textContent = project.title;
  dialog.querySelector("#dialog-intro").textContent = project.intro;
  dialog.querySelector("#dialog-details").replaceChildren(...project.details.map(([heading, description]) => {
    const line = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = heading;
    line.append(title, " · " + description);
    return line;
  }));
  dialog.querySelector("#dialog-links").replaceChildren(...spanishProject.links.map(([label, href], index) => {
    const link = document.createElement("a");
    link.className = index === 0 ? "button button-primary" : "text-link";
    link.href = href;
    link.textContent = translate(englishProjects[key].links[index], label);
    if (href.startsWith("#")) link.addEventListener("click", () => dialog.close("jump"));
    return link;
  }));
}

for (const button of document.querySelectorAll("button[data-project]")) {
  button.addEventListener("click", () => {
    projectTrigger = button;
    renderProject(button.dataset.project);
    dialog.returnValue = "";
    dialog.showModal();
    dialog.scrollTop = 0;
  });
}
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
    dialog.close();
  }
});
dialog.addEventListener("close", () => {
  if (dialog.returnValue === "jump") {
    const koharuHeading = document.querySelector("#koharu-heading");
    koharuHeading.setAttribute("tabindex", "-1");
    koharuHeading.focus({ preventScroll: true });
  } else {
    projectTrigger?.focus({ preventScroll: true });
  }
});

const filters = [...document.querySelectorAll(".archive-filters button")];
const search = document.querySelector(".archive-search input");
const archiveCount = document.querySelector("#archive-count");
const emptyState = document.querySelector(".empty-state");
const normalize = (value) => value.toLocaleLowerCase("es").normalize("NFD").replace(/\p{Diacritic}/gu, "");
const cards = [...document.querySelectorAll(".repo-card")].map((card) => ({
  card,
  categories: card.dataset.category.split(" "),
  content: normalize([
    card.textContent,
    card.dataset.keywords,
    ...[...card.querySelectorAll("[data-es]")].map((element) => element.dataset.es)
  ].join(" "))
}));
let category = "todos";

function filterArchive() {
  const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const { card, categories, content } of cards) {
    const selected = category === "todos" || categories.includes(category);
    card.hidden = !selected || !terms.every((term) => content.includes(term));
    if (!card.hidden) count += 1;
  }
  archiveCount.textContent = count === 1 ? translate("1 repository", "1 repositorio") : count + translate(" repositories", " repositorios");
  emptyState.hidden = count > 0;
}
for (const button of filters) {
  button.addEventListener("click", () => {
    category = button.dataset.filter;
    for (const filter of filters) filter.setAttribute("aria-pressed", String(filter === button));
    filterArchive();
  });
}
search.addEventListener("input", filterArchive);

const slides = [
  { file: "reactor", caption: ["Reactor", "Reactor"], alt: ["The Infinity Fusion Center reactor in operation", "El reactor de Infinity Fusion Center en funcionamiento"] },
  { file: "reactor-control", caption: ["Control room", "Sala de control"], alt: ["Consoles inside the reactor control room", "Consolas dentro de la sala de control del reactor"] },
  { file: "reactor-overview", caption: ["Research facility", "Complejo de investigación"], alt: ["An elevated view of the Infinity Fusion Center facility", "Vista elevada del complejo de Infinity Fusion Center"] },
  { file: "reactor-chamber", caption: ["Reactor chamber", "Cámara del reactor"], alt: ["Inside the Infinity Fusion Center reactor chamber", "Interior de la cámara del reactor de Infinity Fusion Center"] }
];
const galleryImage = document.querySelector("#studio-image");
const galleryCaption = document.querySelector("#studio-caption");
const galleryButtons = [...document.querySelectorAll("[data-slide]")];
let selectedSlide = 0;

function renderGallery() {
  const slide = slides[selectedSlide];
  const src = "assets/" + slide.file + ".webp";
  if (galleryImage.getAttribute("src") !== src) galleryImage.src = src;
  galleryImage.alt = translate(...slide.alt);
  galleryCaption.textContent = translate(...slide.caption);
  for (const button of galleryButtons) button.setAttribute("aria-pressed", String(Number(button.dataset.slide) === selectedSlide));
}
for (const button of galleryButtons) {
  button.addEventListener("click", () => {
    selectedSlide = Number(button.dataset.slide);
    renderGallery();
    animateImage(galleryImage);
  });
}

const demos = {
  anime: {
    command: "/anime buscar", file: "koharu-anime",
    description: ["Anime cards with plot summaries, ratings, characters and AniList recommendations.", "Fichas con sinopsis, puntuación, personajes y recomendaciones de AniList."],
    alt: ["Preview of Koharu’s response to an anime command", "Vista previa de la respuesta de Koharu a un comando de anime"]
  },
  perfil: {
    command: "/perfil", file: "koharu-roles",
    description: ["A profile card with your bio, coins, level and favorite series.", "Una tarjeta personal con bio, monedas, nivel y tus series favoritas."],
    alt: ["Preview of a member’s profile in Koharu", "Vista previa del perfil de un miembro en Koharu"]
  },
  moda: {
    command: "/moda outfit", file: "koharu-fashion",
    description: ["An outfit for the occasion, with its own color palette.", "Una propuesta de outfit según la ocasión, con su propia paleta de colores."],
    alt: ["Preview of a suggested outfit and its color palette", "Vista previa de una sugerencia de outfit con paleta de colores"]
  },
  juego: {
    command: "/blackjack", file: "koharu-game",
    description: ["An interactive game of blackjack with the server’s virtual coins.", "Una partida de blackjack con botones y monedas virtuales del servidor."],
    alt: ["Preview of a blackjack game in Discord", "Vista previa de una partida de blackjack en Discord"]
  }
};
const demoImage = document.querySelector("#demo-image");
const demoCommand = document.querySelector("#demo-command");
const demoDescription = document.querySelector("#demo-description");
const demoButtons = [...document.querySelectorAll("[data-demo]")];
let selectedDemo = "anime";

function renderDemo() {
  const demo = demos[selectedDemo];
  demoCommand.textContent = demo.command;
  demoDescription.textContent = translate(...demo.description);
  const src = "assets/" + demo.file + ".webp";
  if (demoImage.getAttribute("src") !== src) demoImage.src = src;
  demoImage.alt = translate(...demo.alt);
  for (const button of demoButtons) button.setAttribute("aria-pressed", String(button.dataset.demo === selectedDemo));
}
for (const button of demoButtons) {
  button.addEventListener("click", () => {
    selectedDemo = button.dataset.demo;
    renderDemo();
    animateImage(demoImage);
  });
}

const copyButton = document.querySelector("#copy-email");
const contactStatus = document.querySelector(".contact-status");
let emailCopied = false;
copyButton.addEventListener("click", async () => {
  const email = copyButton.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    emailCopied = true;
    contactStatus.textContent = translate("Email copied.", "Correo copiado.");
  } catch {
    emailCopied = false;
    contactStatus.textContent = email;
  }
});

const menu = document.querySelector("#site-nav");
const menuButton = document.querySelector(".menu-button");
let menuOpen = false;
function setMenu(open) {
  menuOpen = open;
  menu.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? translate("Close menu", "Cerrar menú") : translate("Open menu", "Abrir menú"));
  menuButton.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
}
menuButton.addEventListener("click", () => setMenu(!menuOpen));
menu.addEventListener("click", (event) => {
  if (event.target.closest("a") && menuOpen) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuOpen) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener("click", (event) => {
  if (menuOpen && !event.target.closest(".site-header")) setMenu(false);
});
matchMedia("(max-width: 820px)").addEventListener("change", () => setMenu(false));

const root = document.documentElement;
const hero = document.querySelector(".studio-hero");
const scene = hero.querySelector(".hero-scene");
const film = scene.querySelector(".studio-film");
film.addEventListener("playing", () => film.classList.add("is-playing"));
const canvas = hero.querySelector(".embers");
const ctx = canvas.getContext("2d");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const precisionPointer = matchMedia("(pointer: fine)");
const motionButton = document.querySelector(".motion-button");
let motionOverride;
try {
  motionOverride = localStorage.getItem("iris-motion");
} catch {
  motionOverride = null;
}
let animationFrame = 0;
let heroVisible = !("IntersectionObserver" in window);
let particles = [];
let bounds = { width: 0, height: 0 };
let lastFrame = 0;

const motionOff = () => reducedMotion.matches || motionOverride === "paused";
function animateImage(image) {
  if (motionOff() || !image.animate) return;
  image.getAnimations().forEach((animation) => animation.cancel());
  image.animate([{ opacity: .3 }, { opacity: 1 }], { duration: 230, easing: "ease-out" });
}

function updateMotion() {
  const paused = motionOff();
  root.classList.toggle("motion-paused", paused);
  motionButton.setAttribute("aria-pressed", String(paused));
  const motionLabel = paused ? translate("Play animations", "Activar animaciones") : translate("Pause animations", "Pausar animaciones");
  motionButton.setAttribute("aria-label", motionLabel);
  motionButton.title = motionLabel;
  motionButton.disabled = reducedMotion.matches;
  if (reducedMotion.matches) motionButton.title = translate("Reduced motion is set by your device", "Movimiento reducido por preferencia del sistema");
  if (paused) {
    scene.style.removeProperty("--parallax-x");
    scene.style.removeProperty("--parallax-y");
    document.getAnimations().filter((animation) => animation instanceof Animation && !(animation instanceof CSSAnimation) && !(animation instanceof CSSTransition)).forEach((animation) => animation.cancel());
  }
  syncAmbient();
}
motionButton.addEventListener("click", () => {
  motionOverride = motionOff() ? "enabled" : "paused";
  try {
    localStorage.setItem("iris-motion", motionOverride);
  } catch {
    // The button still controls motion when storage is restricted.
  }
  updateMotion();
});
reducedMotion.addEventListener("change", updateMotion);

const sectionLinks = [...menu.querySelectorAll('a[href^="#"]')];
const trackedSections = sectionLinks.map((link) => document.querySelector(link.hash));
let scrollFrame = 0;
function updateScroll() {
  scrollFrame = 0;
  const maxScroll = root.scrollHeight - innerHeight;
  const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
  document.querySelector(".scroll-progress").style.setProperty("--progress", progress);
  const active = trackedSections.findLastIndex((section) => section.getBoundingClientRect().top < innerHeight * .34);
  for (const [index, link] of sectionLinks.entries()) {
    if (index === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
function requestScrollUpdate() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
}
addEventListener("scroll", requestScrollUpdate, { passive: true });
addEventListener("resize", requestScrollUpdate, { passive: true });
requestScrollUpdate();

if ("IntersectionObserver" in window) {
  root.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: .13 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
  const heroObserver = new IntersectionObserver(([entry]) => {
    heroVisible = entry.intersectionRatio >= .2;
    syncAmbient();
  }, { threshold: .2 });
  heroObserver.observe(hero);
}

hero.addEventListener("pointermove", (event) => {
  if (!precisionPointer.matches || motionOff()) return;
  const box = hero.getBoundingClientRect();
  scene.style.setProperty("--parallax-x", (0.5 - (event.clientX - box.left) / box.width) * 19 + "px");
  scene.style.setProperty("--parallax-y", (0.5 - (event.clientY - box.top) / box.height) * 13 + "px");
});
hero.addEventListener("pointerleave", () => {
  scene.style.removeProperty("--parallax-x");
  scene.style.removeProperty("--parallax-y");
});

function sizeEmbers() {
  if (!ctx) return;
  bounds = { width: hero.clientWidth, height: hero.clientHeight };
  const density = Math.min(devicePixelRatio || 1, 1.7);
  canvas.width = Math.round(bounds.width * density);
  canvas.height = Math.round(bounds.height * density);
  ctx.setTransform(density, 0, 0, density, 0, 0);
  const count = Math.min(40, Math.round(bounds.width / 33));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * bounds.width,
    y: Math.random() * bounds.height,
    drift: (Math.random() - .5) * 12,
    speed: 8 + Math.random() * 24,
    radius: .55 + Math.random() * 1.45,
    phase: Math.random() * Math.PI * 2
  }));
}
function renderEmbers(time) {
  const elapsed = lastFrame ? Math.min((time - lastFrame) / 1000, .05) : 0;
  lastFrame = time;
  ctx.clearRect(0, 0, bounds.width, bounds.height);
  for (const ember of particles) {
    ember.x += ember.drift * elapsed;
    ember.y -= ember.speed * elapsed;
    if (ember.x < -4) ember.x = bounds.width;
    if (ember.x > bounds.width + 4) ember.x = 0;
    if (ember.y < -4) ember.y = bounds.height;
    const opacity = .16 + (.5 + .5 * Math.sin(time * .0017 + ember.phase)) * .5;
    ctx.fillStyle = "rgba(240,131,125," + opacity + ")";
    ctx.beginPath();
    ctx.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  animationFrame = requestAnimationFrame(renderEmbers);
}
function syncEmbers() {
  const active = ctx && heroVisible && !document.hidden && !motionOff();
  if (active && !animationFrame) {
    if (!particles.length) sizeEmbers();
    animationFrame = requestAnimationFrame(renderEmbers);
  } else if (!active && animationFrame) {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    lastFrame = 0;
  }
}
function syncAmbient() {
  syncEmbers();
  if (!heroVisible || document.hidden || motionOff()) {
    film.pause();
    return;
  }
  if (!film.getAttribute("src")) film.src = film.dataset.src;
  if (film.paused) film.play().catch(() => {});
}
if ("ResizeObserver" in window) new ResizeObserver(sizeEmbers).observe(hero);
else addEventListener("resize", sizeEmbers, { passive: true });
document.addEventListener("visibilitychange", syncAmbient);

const petalContainer = document.querySelector(".petals");
for (let index = 0; index < 14; index += 1) {
  const petal = document.createElement("i");
  petal.className = "petal";
  petal.style.setProperty("--start", (index * 7.2 + Math.random() * 5) + "%");
  petal.style.setProperty("--size", (6 + Math.random() * 11) + "px");
  petal.style.setProperty("--duration", (10 + Math.random() * 14) + "s");
  petal.style.setProperty("--delay", (-Math.random() * 16) + "s");
  petal.style.setProperty("--drift", (-125 + Math.random() * 240) + "px");
  petalContainer.append(petal);
}
const discordStatus = document.querySelector("#discord-status");
const discordMembers = document.querySelector("#discord-members");
const discordOnline = document.querySelector("#discord-online");
const discordRefreshInterval = 60_000;
let discordCounts = null;
let discordError = false;
let nextDiscordRefresh = 0;

function renderDiscord() {
  const number = new Intl.NumberFormat(translate("en-US", "es-CL"));
  discordMembers.textContent = discordCounts ? number.format(discordCounts.members) : "—";
  discordOnline.textContent = discordCounts ? number.format(discordCounts.online) : "—";
  let status = translate("Checking Discord…", "Consultando Discord…");
  if (discordCounts) status = discordError
    ? translate("Last estimate from Discord", "Última estimación de Discord")
    : translate("Discord estimates · auto-refresh", "Estimaciones de Discord · actualización automática");
  else if (discordError) status = translate("Counts temporarily unavailable", "Recuento temporalmente no disponible");
  if (discordStatus.textContent !== status) discordStatus.textContent = status;
}

async function refreshDiscord() {
  if (document.hidden || Date.now() < nextDiscordRefresh) return;
  nextDiscordRefresh = Date.now() + discordRefreshInterval;
  try {
    const response = await fetch("https://discord.com/api/v10/invites/QqYvfJcTqd?with_counts=true", {
      credentials: "omit",
      signal: AbortSignal.timeout(8_000)
    });
    if (!response.ok) throw new Error("Discord returned " + response.status);
    const invite = await response.json();
    const members = invite.approximate_member_count;
    const online = invite.approximate_presence_count;
    const validCount = (count) => Number.isSafeInteger(count) && count >= 0;
    if (invite.guild?.id !== "1033429269554151444" || !validCount(members) || !validCount(online)) throw new Error("Missing StromStudios counts");
    discordCounts = { members, online };
    discordError = false;
  } catch {
    discordError = true;
  }
  renderDiscord();
}
setInterval(refreshDiscord, discordRefreshInterval);
document.addEventListener("visibilitychange", refreshDiscord);

const localeButtons = [...document.querySelectorAll("[data-language]")];
const statusLinks = [...document.querySelectorAll("[data-status-link]")];
const translatableText = [...document.querySelectorAll("[data-es]")].map((element) => [element, element.textContent]);
const translatableAttributes = ["aria-label", "alt", "placeholder", "content"].flatMap((attribute) =>
  [...document.querySelectorAll("[data-es-" + attribute + "]")].map((element) => [element, attribute, element.getAttribute(attribute)])
);

function setLanguage(nextLanguage) {
  language = nextLanguage;
  root.lang = language;
  for (const [element, english] of translatableText) element.textContent = translate(english, element.dataset.es);
  for (const [element, attribute, english] of translatableAttributes) {
    element.setAttribute(attribute, translate(english, element.getAttribute("data-es-" + attribute)));
  }
  for (const button of localeButtons) button.setAttribute("aria-pressed", String(button.dataset.language === language));
  for (const link of statusLinks) {
    const destination = new URL(link.href);
    if (language === "es") destination.searchParams.set("lang", "es");
    else destination.searchParams.delete("lang");
    link.href = destination;
  }
  setMenu(menuOpen);
  renderGallery();
  renderDemo();
  filterArchive();
  renderDiscord();
  updateMotion();
  if (dialog.open) renderProject(projectTrigger.dataset.project);
  if (emailCopied) contactStatus.textContent = translate("Email copied.", "Correo copiado.");
}

function useUrlLanguage() {
  setLanguage(new URLSearchParams(location.search).get("lang") === "es" ? "es" : "en");
}
for (const button of localeButtons) {
  button.addEventListener("click", () => {
    const url = new URL(location.href);
    if (button.dataset.language === "es") url.searchParams.set("lang", "es");
    else url.searchParams.delete("lang");
    history.replaceState(history.state, "", url);
    setLanguage(button.dataset.language);
  });
}
addEventListener("popstate", useUrlLanguage);
useUrlLanguage();
refreshDiscord();
