const root = document.documentElement;
const frame = document.querySelector(".studio-hero");
const film = frame.querySelector("video");
const playButton = document.querySelector("#studio-play");
const playLabel = document.querySelector("#studio-play-label");
const feedback = document.querySelector("#studio-feedback");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const translate = (en, es) => root.lang === "es" ? es : en;

let frameVisible = !("IntersectionObserver" in window);
let viewerPaused = false;
let explicitPlay = false;
let phase = "idle";
let attempt = 0;
let recovered = false;
let videoTimeout;
let lastFrameTime;
const motionPaused = () => reduceMotion.matches || root.classList.contains("motion-paused");
const shouldPlay = () => frameVisible && !document.hidden && !viewerPaused && (explicitPlay || !motionPaused());

function renderFilm() {
  const active = phase === "playing" || phase === "loading";
  film.classList.toggle("is-playing", phase === "playing");
  playButton.dataset.playing = String(active);
  playButton.setAttribute("aria-label", active
    ? translate("Pause studio film", "Pausar video del estudio")
    : translate("Play studio film", "Reproducir video del estudio"));
  playLabel.textContent = active ? translate("Pause", "Pausar") : translate("Play", "Reproducir");
  const message = phase === "loading" ? translate("Loading film…", "Cargando video…")
    : phase === "blocked" ? translate("Select Play to start the film.", "Selecciona Reproducir para iniciar el video.")
    : phase === "unavailable" ? translate("Playback interrupted. You can try again.", "La reproducción se interrumpió. Puedes volver a intentarlo.")
    : "";
  if (feedback.textContent !== message) feedback.textContent = message;
  feedback.hidden = !message;
}

function setPhase(next) {
  phase = next;
  renderFilm();
}

function stopFilm(next = "idle") {
  attempt += 1;
  clearTimeout(videoTimeout);
  film.pause();
  setPhase(next);
}

function watchPlayback() {
  clearTimeout(videoTimeout);
  videoTimeout = setTimeout(recoverFilm, 8_000);
}

function recoverFilm() {
  if (!shouldPlay()) return;
  if (recovered) {
    stopFilm("unavailable");
    return;
  }
  recovered = true;
  startFilm(true);
}

function startFilm(reload = false) {
  const currentAttempt = ++attempt;
  if (!film.hasAttribute("src")) film.src = film.dataset.src;
  else if (reload || film.error) film.load();
  film.muted = true;
  setPhase("loading");
  watchPlayback();
  film.play().catch((error) => {
    if (currentAttempt !== attempt || !shouldPlay()) return;
    if (error.name === "NotAllowedError") stopFilm("blocked");
    else if (error.name !== "AbortError") recoverFilm();
  });
}

function syncFilm() {
  if (!shouldPlay()) {
    if (phase !== "idle") stopFilm();
    recovered = false;
  } else if (phase === "idle") {
    startFilm();
  }
}

playButton.addEventListener("click", () => {
  if (phase === "playing" || phase === "loading") {
    viewerPaused = true;
    explicitPlay = false;
    stopFilm();
  } else {
    viewerPaused = false;
    explicitPlay = true;
    recovered = false;
    startFilm(phase === "unavailable");
  }
});
film.addEventListener("playing", () => {
  if (!shouldPlay()) return;
  lastFrameTime = film.currentTime;
  setPhase("playing");
  watchPlayback();
});
film.addEventListener("timeupdate", () => {
  if (phase !== "playing" || film.paused || film.currentTime === lastFrameTime) return;
  lastFrameTime = film.currentTime;
  watchPlayback();
});
for (const event of ["waiting", "stalled"]) {
  film.addEventListener(event, () => {
    if (phase !== "playing" || !shouldPlay() || film.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return;
    setPhase("loading");
    watchPlayback();
  });
}
document.addEventListener("visibilitychange", syncFilm);
addEventListener("pageshow", syncFilm);
if ("IntersectionObserver" in window) {
  const frameObserver = new IntersectionObserver(([entry]) => {
    frameVisible = entry.isIntersecting;
    syncFilm();
  });
  frameObserver.observe(frame);
}
playButton.hidden = false;
renderFilm();
syncFilm();

const status = document.querySelector("#discord-status");
const members = document.querySelector("#discord-members");
const online = document.querySelector("#discord-online");
const refreshInterval = 60_000;
const retryInterval = 30_000;
let counts;
let discordFailed = false;
let requestPending = false;
let nextRefresh = 0;
let refreshTimer;

function renderDiscord() {
  const number = new Intl.NumberFormat(translate("en-US", "es-CL"));
  members.textContent = counts ? number.format(counts.members) : "—";
  online.textContent = counts ? number.format(counts.online) : "—";
  let message = translate("Checking Discord…", "Consultando Discord…");
  if (counts) {
    message = discordFailed ? translate("Last available estimate", "Última estimación disponible")
      : translate("Estimates from Discord", "Estimaciones de Discord");
  } else if (discordFailed) {
    message = translate("Counts unavailable. Retrying shortly.", "Recuento no disponible. Reintentando en breve.");
  }
  if (status.textContent !== message) status.textContent = message;
}

async function refreshDiscord() {
  if (document.hidden || requestPending || Date.now() < nextRefresh) return;
  requestPending = true;
  clearTimeout(refreshTimer);
  const controller = new AbortController();
  const requestTimeout = setTimeout(() => controller.abort(), 7_000);
  try {
    const response = await fetch("https://discord.com/api/v10/invites/QqYvfJcTqd?with_counts=true", {
      credentials: "omit",
      cache: "no-store",
      signal: controller.signal
    });
    if (!response.ok) throw new Error("Discord returned " + response.status);
    const invite = await response.json();
    const current = { members: invite.approximate_member_count, online: invite.approximate_presence_count };
    if (invite.guild?.id !== "1033429269554151444" ||
        !Object.values(current).every((count) => Number.isSafeInteger(count) && count >= 0)) {
      throw new Error("Missing StromStudios counts");
    }
    counts = current;
    discordFailed = false;
  } catch {
    discordFailed = true;
  } finally {
    clearTimeout(requestTimeout);
    requestPending = false;
    const delay = discordFailed ? retryInterval : refreshInterval;
    nextRefresh = Date.now() + delay;
    refreshTimer = setTimeout(refreshDiscord, delay);
    renderDiscord();
  }
}

let previouslyPaused = motionPaused();
function syncMotionPreference() {
  const paused = motionPaused();
  if (paused !== previouslyPaused) explicitPlay = false;
  previouslyPaused = paused;
  syncFilm();
}
new MutationObserver(() => {
  syncMotionPreference();
  renderFilm();
  renderDiscord();
}).observe(root, { attributeFilter: ["class", "lang"] });
reduceMotion.addEventListener("change", syncMotionPreference);
document.addEventListener("visibilitychange", refreshDiscord);
addEventListener("pageshow", refreshDiscord);
renderDiscord();
refreshDiscord();
