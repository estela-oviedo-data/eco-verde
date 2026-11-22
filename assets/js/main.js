/* =========================================================
   EcoVerde — test de planta ideal, catálogo filtrable
   y favoritos guardados en localStorage
   ========================================================= */

const plantas = [
  { id: "zz", nombre: "Zamioculca", icono: "🪴", luz: "poca", riego: "nunca", toxica: true, precio: 12500, color: "#D8F3DC", desc: "Aguanta semanas sin agua y rincones oscuros." },
  { id: "pothos", nombre: "Potus", icono: "🌿", luz: "poca", riego: "semanal", toxica: true, precio: 6900, color: "#B7E4C7", desc: "Crece rápido y cuelga de cualquier estante." },
  { id: "calathea", nombre: "Calathea", icono: "🍃", luz: "media", riego: "seguido", toxica: false, precio: 14800, color: "#FFE5EC", desc: "Hojas pintadas que se cierran de noche." },
  { id: "peperomia", nombre: "Peperomia", icono: "☘️", luz: "media", riego: "semanal", toxica: false, precio: 7400, color: "#FFF3B0", desc: "Chiquita, simpática y segura para mascotas." },
  { id: "aloe", nombre: "Aloe vera", icono: "🌵", luz: "mucha", riego: "nunca", toxica: true, precio: 5600, color: "#CDEAC0", desc: "Ama el sol y casi no necesita riego." },
  { id: "albahaca", nombre: "Albahaca", icono: "🌱", luz: "mucha", riego: "seguido", toxica: false, precio: 3200, color: "#C7F9CC", desc: "Aromática, para cocinar directo de la maceta." },
  { id: "cinta", nombre: "Lazo de amor", icono: "🎋", luz: "media", riego: "semanal", toxica: false, precio: 5900, color: "#E0FBFC", desc: "Purifica el aire y no es tóxica para gatos." },
  { id: "suculenta", nombre: "Echeveria", icono: "🪷", luz: "mucha", riego: "nunca", toxica: false, precio: 4100, color: "#FFDDE1", desc: "Roseta perfecta para un balcón soleado." }
];

// ---------- Favoritos (persisten aunque cierres el navegador) ----------
function leerFavoritos() {
  try { return JSON.parse(localStorage.getItem("ecoverde-favs")) || []; }
  catch { return []; }
}
let favoritos = leerFavoritos();
function guardarFavoritos() {
  try { localStorage.setItem("ecoverde-favs", JSON.stringify(favoritos)); } catch { /* modo privado */ }
  document.getElementById("totalFavs").textContent = favoritos.length;
}

// ---------- Catálogo ----------
function pintarCatalogo(luz) {
  const lista = plantas.filter(p => luz === "todas" || p.luz === luz);
  document.getElementById("plantas").innerHTML = lista.map(p => `
    <article class="planta" style="--fondo:${p.color}">
      <div class="icono" aria-hidden="true">${p.icono}</div>
      <button class="corazon" data-id="${p.id}" aria-pressed="${favoritos.includes(p.id)}" aria-label="Guardar ${p.nombre}">♥</button>
      <h3>${p.nombre}</h3>
      <p>${p.desc}</p>
      <p class="precio">$${p.precio.toLocaleString("es-AR")}</p>
    </article>`).join("");
}

document.querySelector(".filtros").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  document.querySelectorAll(".filtros button").forEach(x => x.setAttribute("aria-pressed", x === b));
  pintarCatalogo(b.dataset.luz);
});

document.getElementById("plantas").addEventListener("click", e => {
  const b = e.target.closest(".corazon");
  if (!b) return;
  const id = b.dataset.id;
  // Si ya estaba la sacamos; si no, la agregamos
  favoritos = favoritos.includes(id) ? favoritos.filter(f => f !== id) : [...favoritos, id];
  b.setAttribute("aria-pressed", favoritos.includes(id));
  guardarFavoritos();
});

// ---------- Test ----------
/**
 * Da un puntaje a cada planta según las respuestas y devuelve la mejor.
 * Coincidir en luz vale 3 puntos, en riego 2; si hay mascotas, las tóxicas quedan afuera.
 */
function recomendar({ luz, riego, mascotas }) {
  return plantas
    .filter(p => mascotas === "no" || !p.toxica)
    .map(p => ({ ...p, puntos: (p.luz === luz ? 3 : 0) + (p.riego === riego ? 2 : 0) }))
    .sort((a, b) => b.puntos - a.puntos)[0];
}

document.getElementById("formTest").addEventListener("submit", e => {
  e.preventDefault();
  const datos = Object.fromEntries(new FormData(e.target)); // { luz, riego, mascotas }
  const p = recomendar(datos);
  const caja = document.getElementById("recomendacion");
  caja.innerHTML = `
    <span class="icono" aria-hidden="true">${p.icono}</span>
    <div>
      <h3>Tu planta es: ${p.nombre}</h3>
      <p>${p.desc}${datos.mascotas === "si" ? " Además, es segura para tus mascotas." : ""}</p>
    </div>`;
  caja.hidden = false;
  caja.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

pintarCatalogo("todas");
guardarFavoritos();
