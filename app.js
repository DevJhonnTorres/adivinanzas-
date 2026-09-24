// ===== CONFIGURACIÓN =====
// Número de WhatsApp con código de país, solo dígitos (ej: "573001234567").
// Mientras esté vacío, WhatsApp le pide a la persona elegir a quién enviar el mensaje.
const WHATSAPP = "";

const SERVICES = [
  { ic: "❤️‍🔥", name: "Amarres de amor", desc: "Para atraer y unir a la persona que amas.", hot: true },
  { ic: "🍯", name: "Endulzamientos", desc: "Para suavizar el carácter y recuperar el cariño de tu pareja." },
  { ic: "🔄", name: "Retorno de pareja", desc: "Para que esa persona vuelva a tu vida." },
  { ic: "🛡️", name: "Quitar brujería y maleficios", desc: "Para romper trabajos, hechizos y males puestos." },
  { ic: "🌿", name: "Limpiezas y despojos", desc: "Para limpiar las malas energías de ti, tu casa o tu negocio." },
  { ic: "🪬", name: "Protección", desc: "Contra la envidia, el mal de ojo y las malas intenciones." },
  { ic: "💰", name: "Rituales de dinero y suerte", desc: "Para abrir caminos en el trabajo y los negocios." },
  { ic: "🔮", name: "Tarot y videncia", desc: "Descubre tu futuro en el amor, el dinero y la salud." },
];

const TOPICS = ["💖 Amor", "💼 Trabajo", "💰 Dinero", "🌿 Salud", "🧭 Una decisión", "🕯️ Brujería"];

const SPREADS = [
  { id: "one", name: "Una carta", note: "Respuesta rápida", pos: ["Tu respuesta"] },
  { id: "three", name: "Pasado · Presente · Futuro", note: "3 cartas · la más popular", pos: ["Pasado", "Presente", "Futuro"] },
  { id: "love", name: "Tirada del amor", note: "5 cartas", pos: ["Tú", "La otra persona", "La relación", "El obstáculo", "El futuro"] },
];

const MAJOR = [
  ["0", "El Loco", "🎒"], ["I", "El Mago", "✨"], ["II", "La Sacerdotisa", "📜"], ["III", "La Emperatriz", "👑"],
  ["IV", "El Emperador", "🏛️"], ["V", "El Sumo Sacerdote", "🔑"], ["VI", "Los Enamorados", "💞"], ["VII", "El Carro", "🐎"],
  ["VIII", "La Fuerza", "🦁"], ["IX", "El Ermitaño", "🏮"], ["X", "La Rueda de la Fortuna", "☸️"], ["XI", "La Justicia", "⚖️"],
  ["XII", "El Colgado", "🙃"], ["XIII", "La Muerte", "💀"], ["XIV", "La Templanza", "🏺"], ["XV", "El Diablo", "😈"],
  ["XVI", "La Torre", "🗼"], ["XVII", "La Estrella", "⭐"], ["XVIII", "La Luna", "🌙"], ["XIX", "El Sol", "☀️"],
  ["XX", "El Juicio", "📯"], ["XXI", "El Mundo", "🌍"],
];
const SUITS = [["Bastos", "🔥"], ["Copas", "🏆"], ["Espadas", "⚔️"], ["Oros", "🪙"]];
const RANKS = [["1", "As"], ["2", "Dos"], ["3", "Tres"], ["4", "Cuatro"], ["5", "Cinco"], ["6", "Seis"], ["7", "Siete"],
  ["8", "Ocho"], ["9", "Nueve"], ["10", "Diez"], ["S", "Sota"], ["C", "Caballero"], ["R", "Reina"], ["K", "Rey"]];

const DECK = [
  ...MAJOR.map(([n, name, sym]) => ({ n, name, sym })),
  ...SUITS.flatMap(([suit, sym]) => RANKS.map(([n, r]) => ({ n, name: `${r} de ${suit}`, sym }))),
];

// ===== Utilidades =====
const $ = (s) => document.querySelector(s);
const waUrl = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function linkWa(el, msg) { el.href = waUrl(msg); el.target = "_blank"; el.rel = "noopener"; }

// ===== Enlaces de WhatsApp y servicios =====
document.querySelectorAll(".wa-link").forEach((el) => linkWa(el, el.dataset.msg));
$("#yr").textContent = new Date().getFullYear();

$("#svc").innerHTML = SERVICES.map((s) => `
  <div class="sv${s.hot ? " hot" : ""}">${s.hot ? '<span class="tag">Más pedido</span>' : ""}
    <div class="ic">${s.ic}</div><h3>${s.name}</h3><p>${s.desc}</p>
    <a href="${waUrl(`Hola 🔮 Quiero información sobre: ${s.name}.`)}" target="_blank" rel="noopener">Consultar por WhatsApp →</a>
  </div>`).join("");

// ===== Tarot =====
const state = { topic: null, spread: SPREADS[1], picked: [], deck: [] };

$("#chips").innerHTML = TOPICS.map((t) => `<button class="chip" type="button">${t}</button>`).join("");
$("#chips").addEventListener("click", (e) => {
  const b = e.target.closest(".chip"); if (!b) return;
  const on = !b.classList.contains("on");
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("on"));
  b.classList.toggle("on", on);
  state.topic = on ? b.textContent.replace(/^\S+\s/, "") : null;
});

$("#spreads").innerHTML = SPREADS.map((s) => `
  <button type="button" class="spread${s === state.spread ? " on" : ""}" data-id="${s.id}">
    <div class="mini">${"<i></i>".repeat(s.pos.length)}</div><b>${s.name}</b><small>${s.note}</small>
  </button>`).join("");
$("#spreads").addEventListener("click", (e) => {
  const b = e.target.closest(".spread"); if (!b) return;
  state.spread = SPREADS.find((s) => s.id === b.dataset.id);
  document.querySelectorAll(".spread").forEach((x) => x.classList.toggle("on", x === b));
});

function show(n) {
  document.querySelectorAll(".pane").forEach((p) => p.classList.toggle("on", p.id === "p" + n));
  document.querySelectorAll(".step").forEach((s) => s.classList.toggle("on", s.dataset.s == n));
  $("#tarot .tool").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderDeck() {
  const deck = $("#deck");
  deck.innerHTML = state.deck.map((_, i) =>
    `<div class="card back" data-i="${i}" style="animation-delay:${i * 8}ms"></div>`).join("");
  deck.scrollLeft = (deck.scrollWidth - deck.clientWidth) / 2;
}

function renderSlots() {
  const pos = state.spread.pos;
  $("#slots").innerHTML = pos.map((p, i) => state.picked[i]
    ? `<div class="slot filled"><div class="card back"></div></div>`
    : `<div class="slot">${p}</div>`).join("");
  const left = pos.length - state.picked.length;
  $("#count").textContent = `${state.picked.length} de ${pos.length} cartas elegidas`;
  $("#pick-msg").innerHTML = left
    ? `Elige <b style="color:var(--gold)">${left} carta${left > 1 ? "s" : ""}</b> guiándote por tu intuición.`
    : "Revelando tus cartas…";
}

function startPick() {
  const rev = $("#rev").checked;
  state.deck = shuffle(DECK.map((c) => ({ ...c, rev: rev && Math.random() < 0.5 })));
  state.picked = [];
  renderSlots();
  renderDeck();
}

$("#go").addEventListener("click", () => { show(2); startPick(); });
$("#reshuffle").addEventListener("click", startPick);
$("#again").addEventListener("click", () => { $("#lock").classList.remove("on"); show(1); });

$("#deck").addEventListener("click", (e) => {
  const c = e.target.closest(".card"); if (!c || c.classList.contains("gone")) return;
  if (state.picked.length >= state.spread.pos.length) return;
  c.classList.add("gone");
  state.picked.push(state.deck[+c.dataset.i]);
  renderSlots();
  if (state.picked.length === state.spread.pos.length) setTimeout(reveal, 700);
});

function reveal() {
  show(3);
  const { picked, spread } = state;
  $("#reveal").innerHTML = picked.map((c, i) => `
    <div class="pos">
      <div class="flip"><div class="inner"><div class="card back"></div>
        <div class="card face${c.rev ? " rev" : ""}"><span class="n">${c.n}</span><span class="sym">${c.sym}</span><span class="t">${c.name.toUpperCase()}</span></div>
      </div></div>
      <small>${spread.pos[i].toUpperCase()}</small><span>${c.name}${c.rev ? " · invertida" : ""}</span>
    </div>`).join("");
  const flips = document.querySelectorAll("#reveal .flip");
  flips.forEach((f, i) => setTimeout(() => f.classList.add("on"), 500 + i * 650));

  const q = $("#q").value.trim();
  $("#lock-text").innerHTML = (q ? `Las cartas ya hablaron sobre <i>“${esc(q)}”</i>.<br>` : "Las cartas ya hablaron.<br>")
    + "Para ver tu adivinanza, <b>escríbeme al WhatsApp</b> y te la revelo en privado.";
  const msg = [
    "Hola 🔮 Quiero ver mi adivinanza.", "",
    q ? `*Mi pregunta:* ${q}` : null,
    state.topic ? `*Tema:* ${state.topic}` : null,
    `*Tirada:* ${spread.name}`,
    "*Mis cartas:*",
    ...picked.map((c, i) => `${i + 1}. ${spread.pos[i]}: ${c.name}${c.rev ? " (invertida)" : ""}`),
  ].filter((l) => l !== null).join("\n");
  $("#wa-result").href = waUrl(msg);
  setTimeout(() => $("#lock").classList.add("on"), 700 + flips.length * 650);
}
