const totalElement = document.querySelector("#portfolio-visit-total");
const publicHost = "iris.is-a.dev";
const counterKey = "portfolio-7a970e699e884b43b9721a1c822b7b09";
const browserMarker = "iris-portfolio-visit:" + counterKey;
const startingTotal = Number(totalElement.textContent);
const refreshInterval = 45_000;
let total = startingTotal;
let refreshing = false;

function renderTotal() {
  const locale = document.documentElement.lang === "es" ? "es-CL" : "en-US";
  totalElement.textContent = new Intl.NumberFormat(locale).format(total);
}

async function requestTotal(action) {
  const response = await fetch(`https://abacus.jasoncameron.dev/${action}/${publicHost}/${counterKey}`, {
    cache: "no-store",
    credentials: "omit",
    keepalive: action === "hit",
    referrerPolicy: "no-referrer",
    signal: AbortSignal.timeout(6_000)
  });
  if (!response.ok) throw new Error(`Visit counter returned ${response.status}`);
  const { value } = await response.json();
  if (!Number.isSafeInteger(value) || value < startingTotal) throw new Error("Invalid visit total");
  return value;
}

async function recordOrRead() {
  // The GitHub Pages preview shows the same total without recording a visit.
  if (location.hostname !== publicHost) return requestTotal("get");
  try {
    if (localStorage.getItem(browserMarker)) return requestTotal("get");
    // Reserve the browser's visit before sending it so a reload cannot send it twice.
    localStorage.setItem(browserMarker, "1");
  } catch {
    return requestTotal("get");
  }
  return requestTotal("hit");
}

async function refreshTotal(recordVisit = false) {
  if (document.hidden || refreshing) return;
  refreshing = true;
  try {
    const value = recordVisit
      ? await (navigator.locks ? navigator.locks.request(browserMarker, recordOrRead) : recordOrRead())
      : await requestTotal("get");
    total = Math.max(total, value);
    renderTotal();
  } catch {
    // Keep the last displayed total while the service is unavailable.
  } finally {
    refreshing = false;
  }
}

const refreshVisible = () => refreshTotal(true);
new MutationObserver(renderTotal).observe(document.documentElement, {
  attributeFilter: ["lang"]
});
document.addEventListener("visibilitychange", refreshVisible);
setInterval(refreshTotal, refreshInterval);
refreshVisible();
