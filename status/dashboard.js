const byId = (id) => document.getElementById(id);
const root = document.documentElement;
const languages = [...document.querySelectorAll("[data-language]")];
const textLabels = [...document.querySelectorAll("[data-es]")].map((node) => [node, node.textContent]);
const ariaLabels = [...document.querySelectorAll("[data-es-label]")].map((node) => [node, node.getAttribute("aria-label")]);
const portfolioLinks = [...document.querySelectorAll("[data-portfolio]")];
const cards = [...document.querySelectorAll("[data-service]")];
const orbitPoints = [...document.querySelectorAll("[data-orbit]")];
const refreshButton = byId("refresh");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const refreshEvery = 30_000;
const nubiSignalLifetime = 150_000;
const isPortfolioPreview = location.hostname === "iriss-dev.github.io";
const axisStates = { up: "ok", ok: "ok", degraded: "degraded", deg: "degraded", cub: "degraded", down: "down", mnt: "maintenance" };
const discordStates = { none: "ok", minor: "degraded", major: "degraded", critical: "down", maintenance: "maintenance" };
const stateLabels = {
  checking: ["Checking", "Consultando"],
  ok: ["Operational", "Operativo"],
  degraded: ["Degraded", "Degradado"],
  down: ["Outage", "Interrupción"],
  maintenance: ["Maintenance", "Mantenimiento"],
  unknown: ["No signal", "Sin señal"],
  stale: ["Signal expired", "Señal vencida"]
};
const componentLabels = {
  bot: ["Discord bot", "Bot de Discord"],
  web: ["Web dashboard", "Panel web"],
  verificacion: ["Verification", "Verificación"],
  onyx: ["ONYX", "ONYX"],
  datos: ["Data storage", "Almacenamiento"]
};

let language = "en";
let fetchInProgress = false;
let checkedAt = null;
let motionPaused = false;
const sources = {
  axis: { value: null, error: false },
  invite: { value: null, error: false },
  discord: { value: null, error: false },
  nubi: { value: null, error: false }
};
const t = (en, es) => language === "es" ? es : en;
const label = (state) => t(...stateLabels[state]);
const locale = () => t("en-US", "es-CL");
const count = (value) => new Intl.NumberFormat(locale()).format(value);
const clock = (time) => new Intl.DateTimeFormat(locale(), { timeStyle: "medium" }).format(time);
const tracked = (source) => sources[source].error ? "unknown" : checkedAt === null ? "checking" : "ok";

async function getJson(url) {
  const response = await fetch(url, {
    credentials: "omit",
    cache: "no-store",
    signal: AbortSignal.timeout(7_000)
  });
  if (!response.ok) throw new Error(`Status source returned ${response.status}`);
  return response.json();
}

async function readAxis() {
  const data = await getJson("https://axis-bot.app/api/status");
  if (!Object.hasOwn(axisStates, data.general) || !Array.isArray(data.componentes)) {
    throw new Error("Unknown Axis status");
  }
  return data;
}

async function readInvite() {
  const data = await getJson("https://discord.com/api/v10/invites/QqYvfJcTqd?with_counts=true");
  const members = data.approximate_member_count;
  const online = data.approximate_presence_count;
  if (data.guild?.id !== "1033429269554151444" ||
      ![members, online].every((value) => Number.isSafeInteger(value) && value >= 0)) {
    throw new Error("Missing StromStudios counts");
  }
  return { members, online };
}

async function readDiscord() {
  const data = await getJson("https://status.discord.com/api/v2/status.json");
  const indicator = data.status?.indicator;
  if (!Object.hasOwn(discordStates, indicator)) throw new Error("Unknown Discord status");
  return discordStates[indicator];
}

async function readNubi() {
  const signal = await getJson(new URL("./nubi-signal.json", import.meta.url));
  if (!Number.isSafeInteger(signal.checkedAt) || signal.checkedAt <= 0 || signal.checkedAt > Date.now() + 60_000) {
    throw new Error("Missing Nubi signal timestamp");
  }
  return signal;
}

async function updateSource(name, read) {
  try {
    sources[name].value = await read();
    sources[name].error = false;
  } catch {
    sources[name].error = true;
  }
}

function renderSummary(states) {
  const values = Object.values(states);
  const unavailable = values.filter((state) => state === "unknown" || state === "stale").length;
  const affected = values.filter((state) => state === "degraded" || state === "down" || state === "maintenance").length;
  let state = "checking";
  let message = t("Checking services", "Consultando servicios");
  if (affected) {
    state = values.every((value) => value === "down") ? "down" : "degraded";
    message = affected === 1 ? t("One service reports an issue", "Un servicio reporta un problema")
      : t(`${affected} services report issues`, `${affected} servicios reportan problemas`);
  } else if (unavailable) {
    state = "unknown";
    message = unavailable === 1 ? t("One service has no current signal", "Un servicio está sin señal reciente")
      : t(`${unavailable} services have no current signal`, `${unavailable} servicios están sin señal reciente`);
  } else if (values.every((value) => value === "ok")) {
    state = "ok";
    message = t("All services operational", "Todos los servicios operativos");
  }
  byId("summary").dataset.state = state;
  const output = byId("summary-text");
  if (output.textContent !== message) output.textContent = message;
}

function showState(id, state, message = label(state)) {
  const element = byId(id);
  element.dataset.state = state;
  element.textContent = message;
}

function renderAxis() {
  const source = sources.axis;
  const data = source.value;
  const list = byId("axis-components");
  const incidents = byId("axis-incidents");
  const rows = (data?.componentes ?? []).filter((component) => Object.hasOwn(componentLabels, component?.key));
  list.replaceChildren(...rows.map((component) => {
    const row = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = t(...componentLabels[component.key]);
    const health = document.createElement("span");
    const state = source.error ? "unknown" : Object.hasOwn(axisStates, component.estado) ? axisStates[component.estado] : "unknown";
    health.dataset.state = state;
    health.className = "state";
    health.textContent = label(state);
    const availability = document.createElement("span");
    availability.className = "availability";
    availability.textContent = Number.isFinite(component.d7) && component.d7 >= 0 && component.d7 <= 1
      ? new Intl.NumberFormat(locale(), { style: "percent", maximumFractionDigits: 2 }).format(component.d7)
      : "—";
    row.append(name, health, availability);
    return row;
  }));
  const active = !source.error && Array.isArray(data?.activos) ? data.activos.filter((item) => item?.titulo) : [];
  incidents.hidden = active.length === 0;
  incidents.replaceChildren();
  if (active.length) {
    const heading = document.createElement("h3");
    heading.textContent = t("Active incidents", "Incidentes activos");
    incidents.append(heading);
    for (const item of active.slice(0, 3)) {
      const incident = document.createElement("p");
      incident.textContent = item.titulo[language] ?? item.titulo.en ?? item.titulo.es ?? "";
      incidents.append(incident);
    }
  }
  byId("axis-note").textContent = source.error
    ? t("Could not reach the Axis status feed.", "No se pudo consultar el estado de Axis.") : "";
}

function renderStrom(inviteState, discordState) {
  const { value, error } = sources.invite;
  byId("members").textContent = value ? count(value.members) : "—";
  byId("online").textContent = value ? count(value.online) : "—";
  showState("invite-state", inviteState, inviteState === "ok" ? t("Responding", "Responde") : label(inviteState));
  showState("discord-state", discordState);
  const note = byId("member-note");
  note.hidden = !error;
  note.textContent = value
    ? t("Showing the last available member counts.", "Se muestran las últimas cifras disponibles.")
    : t("Discord has not provided member counts.", "Discord aún no ha entregado las cifras de miembros.");
}

function renderNubi(state) {
  const signal = sources.nubi.value;
  byId("nubi-signal").textContent = signal ? clock(signal.checkedAt) : "—";
  byId("nubi-latency").textContent = state === "ok" && Number.isSafeInteger(signal.pingMs) && signal.pingMs >= 0
    ? `${count(signal.pingMs)} ms` : "—";
  let note = "";
  if (state === "stale") note = t("No heartbeat in the last 2½ minutes.", "Sin señal en los últimos 2½ minutos.");
  if (state === "unknown") note = isPortfolioPreview
    ? t("Nubi sends its signal to iris.is-a.dev.", "Nubi envía su señal a iris.is-a.dev.")
    : t("Waiting for the bot to publish its signal.", "Esperando que el bot publique su señal.");
  byId("nubi-note").textContent = note;
}

function render() {
  const nubi = sources.nubi.value;
  const nubiState = tracked("nubi") === "ok" && Date.now() - nubi.checkedAt > nubiSignalLifetime ? "stale" : tracked("nubi");
  const inviteState = tracked("invite");
  const discordState = tracked("discord") === "ok" ? sources.discord.value : tracked("discord");
  const stromState = ["degraded", "down", "maintenance"].includes(discordState) ? discordState
    : inviteState === "unknown" || discordState === "unknown" ? "unknown" : inviteState;
  const statuses = {
    axis: tracked("axis") === "ok" ? axisStates[sources.axis.value.general] : tracked("axis"),
    nubi: nubiState,
    strom: stromState
  };
  renderSummary(statuses);
  for (const card of cards) {
    const state = statuses[card.dataset.service];
    card.dataset.state = state;
    card.querySelector("[data-service-state]").textContent = label(state);
  }
  for (const point of orbitPoints) point.dataset.state = statuses[point.dataset.orbit];
  if (checkedAt !== null) {
    byId("last-check").dateTime = new Date(checkedAt).toISOString();
    byId("last-check").textContent = clock(checkedAt);
  }
  renderAxis();
  renderStrom(inviteState, discordState);
  renderNubi(nubiState);
}

async function refresh() {
  if (document.hidden || fetchInProgress) return;
  fetchInProgress = true;
  refreshButton.disabled = true;
  try {
    await Promise.all([
      updateSource("axis", readAxis),
      updateSource("invite", readInvite),
      updateSource("discord", readDiscord),
      updateSource("nubi", readNubi)
    ]);
    checkedAt = Date.now();
    render();
  } finally {
    fetchInProgress = false;
    refreshButton.disabled = false;
  }
}

function renderMotion() {
  const button = byId("motion");
  button.hidden = reducedMotion.matches;
  button.setAttribute("aria-pressed", String(motionPaused));
  button.firstElementChild.textContent = motionPaused ? "▶" : "Ⅱ";
  byId("motion-label").textContent = motionPaused ? t("Resume motion", "Reanudar animación") : t("Pause motion", "Pausar animación");
  root.classList.toggle("motion-paused", motionPaused);
}

function setLanguage() {
  language = new URL(location.href).searchParams.get("lang") === "es" ? "es" : "en";
  root.lang = language;
  for (const [node, english] of textLabels) node.textContent = t(english, node.dataset.es);
  for (const [node, english] of ariaLabels) node.setAttribute("aria-label", t(english, node.dataset.esLabel));
  for (const button of languages) button.setAttribute("aria-pressed", String(button.dataset.language === language));
  for (const link of portfolioLinks) link.href = t("../", "../?lang=es");
  renderMotion();
  render();
}

for (const button of languages) {
  button.addEventListener("click", () => {
    const url = new URL(location.href);
    if (button.dataset.language === "es") url.searchParams.set("lang", "es");
    else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
    setLanguage();
  });
}
byId("motion").addEventListener("click", () => {
  motionPaused = !motionPaused;
  renderMotion();
});
reducedMotion.addEventListener("change", renderMotion);
addEventListener("popstate", setLanguage);
refreshButton.addEventListener("click", refresh);
document.addEventListener("visibilitychange", refresh);
setInterval(refresh, refreshEvery);
setLanguage();
refresh();
