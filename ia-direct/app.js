const $ = id => document.getElementById(id);
const DISCS = { tout: "Tout", modeles: "Modèles", images: "Image et son", robots: "Robots", science: "Science", business: "Entreprises", societe: "Société" };
const SCOPES = { news: ["Toutes les sources", "Presse française"], events: ["Tout", "Incontournables"] };
const DATA = "https://raw.githubusercontent.com/arterodrone-netizen/Mini-Planning-/ia-direct-data/";
const PAGE = 40;
const state = { view: "news", disc: "tout", scope: { news: 0, events: 0 }, limit: PAGE };
let news = null, events = null, failed = false, loading = false;
try { Object.assign(state.scope, JSON.parse(localStorage.getItem("ia-scope"))); } catch {}

const fold = s => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const make = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const day = iso => new Date(iso + "T12:00");
const today = () => new Date().toLocaleDateString("sv-SE");
const cap = s => s[0].toUpperCase() + s.slice(1);
const age = iso => {
  const m = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000));
  if (m < 1) return "à l'instant";
  if (m < 60) return `il y a ${m} min`;
  if (m < 1440) return `il y a ${Math.floor(m / 60)} h`;
  return new Date(iso).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
};

// Article anglais : ouvert en français par Google Traduction (impossible pour les liens Google Actualités).
const readable = link => link.startsWith("https://news.google.com/") ? link :
  "https://translate.google.com/translate?sl=en&tl=fr&hl=fr&u=" + encodeURIComponent(link);

function newsCard(i) {
  const card = make("article", "card"), a = make("a"), box = make("div");
  a.href = i.orig ? readable(i.link) : i.link; a.target = "_blank"; a.rel = "noopener noreferrer";
  const d = i.discs.includes(state.disc) ? state.disc : i.discs[0];
  card.style.setProperty("--c", `var(--${d})`);
  if (i.image) {
    const img = make("img"); img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
    img.onerror = () => img.remove(); img.src = i.image; a.append(img);
  }
  const title = make("h2", "", i.title); title.lang = "fr";
  box.append(make("p", "tag", DISCS[d]), title, make("p", "meta", `${i.source} · ${age(i.date)}`));
  a.append(box); card.append(a);
  if (i.orig) {
    const pill = make("a", "pill", "EN");
    pill.href = i.link; pill.target = "_blank"; pill.rel = "noopener noreferrer"; pill.title = i.orig;
    pill.setAttribute("aria-label", "Article en anglais, traduit automatiquement. Ouvrir l'original");
    card.append(pill);
  }
  return card;
}

function eventRow(r) {
  const li = make("li"), a = make("a"), d = make("div", "day"), what = make("div", "what");
  li.style.setProperty("--c", `var(--${r.discs.includes(state.disc) ? state.disc : r.discs[0]})`);
  const start = day(r.start), left = Math.round((start - day(today())) / 864e5);
  d.append(make("b", "", String(start.getDate())), start.toLocaleDateString("fr-FR", { month: "short" }));
  const end = r.end > r.start ? `jusqu'au ${day(r.end).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}` : "";
  what.append(make("h3", "", r.name), make("p", "meta", [r.place, r.level, end].filter(Boolean).join(" · ")));
  a.href = r.link; a.target = "_blank"; a.rel = "noopener noreferrer";
  a.append(d, what, left > 0 ? make("p", "when", left === 1 ? "demain" : `${left} j`) : make("p", "when live", left ? "En cours" : "Aujourd'hui"));
  li.append(a);
  return li;
}

function eventGroups(list) {
  const out = []; let month = "", ul;
  for (const r of list) {
    const m = r.start < today() ? "En ce moment" : cap(day(r.start).toLocaleDateString("fr-FR", { month: "long", year: "numeric" }));
    if (m !== month) { month = m; ul = make("ul", "events"); out.push(make("h2", "section", m), ul); }
    ul.append(eventRow(r));
  }
  return out;
}

const newsGrid = list => { const g = make("div", "news"); g.append(...list.map(newsCard)); return g; };
const inDisc = (d, discs) => d === "tout" || discs.includes(d);
const upcoming = () => (events?.items || []).filter(r => r.end >= today() && inDisc(state.disc, r.discs));

function render() {
  const { view, disc } = state, out = [], q = fold($("search").value.trim());
  document.body.dataset.view = view;
  document.documentElement.style.setProperty("--tint", `var(--${disc})`);
  $("title").textContent = view === "search" ? "Recherche" : disc !== "tout" ? DISCS[disc] : view === "news" ? "Actus" : "Agenda";
  for (const b of $("tabs").children) b.toggleAttribute("aria-current", b.dataset.view === view);
  for (const b of $("discs").children) b.setAttribute("aria-pressed", b.dataset.disc === disc);
  $("scope").replaceChildren(...(SCOPES[view] || []).map((label, n) => {
    const b = make("button", "", label);
    b.setAttribute("aria-pressed", state.scope[view] === n);
    b.onclick = () => { state.scope[view] = n; localStorage.setItem("ia-scope", JSON.stringify(state.scope)); go({}); };
    return b;
  }));

  const src = view === "events" ? events : news;
  $("status").textContent = src ? (failed ? "Hors ligne · mis à jour " : "Mis à jour ") + age(src.updated) : failed ? "" : "Chargement…";
  let list = [], total = 0;
  const cut = l => { total += l.length; return l.slice(0, state.limit); };
  if (view === "news") {
    list = cut((news?.items || []).filter(i => inDisc(disc, i.discs) && (!state.scope.news || i.lang === "fr")));
    if (list.length) out.push(newsGrid(list));
  } else if (view === "events") {
    list = cut(upcoming().filter(r => !state.scope.events || r.major));
    out.push(...eventGroups(list));
  } else if (q) {
    const r = cut(upcoming().filter(r => fold(`${r.name} ${r.place} ${r.level}`).includes(q)));
    const n = cut((news?.items || []).filter(i => inDisc(disc, i.discs) && fold(`${i.title} ${i.orig || ""} ${i.summary} ${i.source}`).includes(q)));
    if (r.length) out.push(...eventGroups(r));
    if (n.length) out.push(make("h2", "section", "Actus"), newsGrid(n));
  }
  if (!out.length && (src || failed)) out.push(make("p", "empty",
    !src ? "Impossible de charger les données. Vérifie ta connexion, puis actualise." :
    view === "search" && !q ? "Cherche une IA, une entreprise ou un événement." :
    view === "events" ? "Aucun rendez-vous annoncé ici pour le moment." : "Aucune actu ici pour le moment."));
  if (total > state.limit) {
    const b = make("button", "more", "Afficher plus");
    b.onclick = () => { state.limit += PAGE; render(); };
    out.push(b);
  }
  $("list").replaceChildren(...out);
  const next = upcoming().slice(0, 12), ul = make("ul", "events");
  ul.append(...next.map(eventRow));
  $("soon").replaceChildren(...(next.length ? [make("h2", "section", "Prochains rendez-vous"), ul] : []));
}

function go(change) {
  Object.assign(state, change, { limit: PAGE });
  const update = () => { render(); scrollTo(0, 0); };
  document.startViewTransition ? document.startViewTransition(update) : update();
}

async function load() {
  if (loading) return;
  loading = true; $("refresh").classList.add("busy");
  const get = async f => { const r = await fetch(f, { cache: "no-cache" }); if (!r.ok) throw new Error(r.status); return r.json(); };
  const [n, c] = await Promise.allSettled([get(DATA + "news.json"), get(DATA + "events.json")]);
  // Un titre anglais pas encore traduit attend la prochaine collecte.
  if (n.value) news = { ...n.value, items: n.value.items.filter(i => i.lang === "fr" || i.orig) };
  if (c.value) events = c.value;
  failed = !navigator.onLine || !n.value || !c.value;
  loading = false; $("refresh").classList.remove("busy"); render();
}

for (const [key, label] of Object.entries(DISCS)) {
  const b = make("button"); b.dataset.disc = key;
  b.style.setProperty("--c", `var(--${key})`);
  b.append(make("i"), label);
  b.onclick = () => { go({ disc: key }); b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); };
  $("discs").append(b);
}
for (const b of $("tabs").children) b.onclick = () => {
  if (state.view === b.dataset.view) scrollTo({ top: 0, behavior: "smooth" });
  else go({ view: b.dataset.view });
};
$("refresh").onclick = load;
$("search").oninput = () => { state.limit = PAGE; render(); };
document.addEventListener("visibilitychange", () => { if (!document.hidden) load(); });
setInterval(() => { if (!document.hidden) load(); }, 120000);
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
  // Première visite : on recharge les données pour qu'elles soient gardées hors ligne.
  if (!navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener("controllerchange", () => { loading = false; load(); }, { once: true });
}
render(); load();
