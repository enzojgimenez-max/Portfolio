// Proyectos reales con tus URLs de Netlify
const proyectos = [
  {
    id: "carrusel",
    nombre: "Carrusel de Fotos",
    descripcion: "Carrusel responsive con navegación, animaciones y autoplay.",
    tecnologias: "JavaScript, HTML, CSS",
    aprendizajes: "Manipulación del DOM, timers, transiciones y responsive design.",
    url: "https://carrusel-interactivo.netlify.app"
  },
  {
    id: "mapa",
    nombre: "Mapa Interactivo",
    descripcion: "Mapa con marcadores, capas y descripción de puntos.",
    tecnologias: "Leaflet, JavaScript, HTML, CSS",
    aprendizajes: "APIs, mapas interactivos y manejo de eventos.",
    url: "https://famous-genie-90ca2d.netlify.app"
  }
];

function crearTarjetas() {
  const grid = document.getElementById("proyectos-grid");

  proyectos.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h4>${p.nombre}</h4>
      <p class="meta">${p.tecnologias}</p>
      <p>${p.descripcion}</p>
      <button data-id="${p.id}">Abrir proyecto</button>
    `;

    grid.appendChild(card);
  });
}

function abrirProyecto(id) {
  const p = proyectos.find((x) => x.id === id);
  if (!p) return;

  window.open(p.url, "_blank", "noopener,noreferrer");
}

// Delegación de click
document.addEventListener("click", (e) => {
  if (e.target && e.target.matches(".card button")) {
    abrirProyecto(e.target.getAttribute("data-id"));
  }
});

// Inicializar
crearTarjetas();
