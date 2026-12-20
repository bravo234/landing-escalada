// =========================================================
// 1. EL MURO: dibuja las presas en SVG y resalta cada ruta
// =========================================================
const COLORES = { amarillo: "#FFC914", verde: "#2FB457", cian: "#1FA2D6", magenta: "#E2246B" };

// Cada ruta es una lista de presas [x, y, tamaño], de abajo hacia arriba
const RUTAS = {
  amarillo: { grado: "V0", texto: "Presas grandes y cerca unas de otras. Ideal para tu primer día.", presas: [[70, 470, 20], [95, 420, 19], [70, 370, 20], [110, 330, 18], [90, 280, 20], [130, 235, 19], [110, 185, 20], [140, 135, 22]] },
  verde: { grado: "V2", texto: "Hay que cruzar el cuerpo y confiar en los pies.", presas: [[200, 480, 16], [180, 425, 15], [230, 385, 14], [205, 330, 15], [250, 290, 13], [215, 235, 15], [255, 180, 14], [230, 120, 18]] },
  cian: { grado: "V4", texto: "Presas pequeñas y un paso largo en la mitad.", presas: [[300, 470, 13], [330, 410, 11], [290, 365, 12], [340, 300, 10], [305, 250, 11], [345, 205, 10], [310, 140, 12], [335, 75, 16]] },
  magenta: { grado: "V6", texto: "Desplome con un salto final. Para quienes ya escalan seguido.", presas: [[150, 490, 12], [185, 440, 9], [140, 395, 10], [270, 360, 9], [165, 300, 10], [280, 255, 9], [195, 190, 10], [200, 60, 18]] },
};

const svg = document.getElementById("muro");
const contenedor = svg.parentElement;
const NS = "http://www.w3.org/2000/svg";

// Una presa con forma irregular (no un círculo perfecto)
function crearPresa(x, y, r, color) {
  const puntos = [];
  const lados = 7;
  for (let i = 0; i < lados; i++) {
    const angulo = (i / lados) * Math.PI * 2;
    // variación fija según la posición, para que siempre se dibuje igual
    const variacion = 0.75 + 0.35 * Math.abs(Math.sin(x * 0.7 + y * 0.3 + i * 1.9));
    puntos.push(`${(x + Math.cos(angulo) * r * variacion).toFixed(1)},${(y + Math.sin(angulo) * r * variacion).toFixed(1)}`);
  }
  const forma = document.createElementNS(NS, "polygon");
  forma.setAttribute("points", puntos.join(" "));
  forma.setAttribute("fill", color);
  forma.setAttribute("stroke", "rgba(0,0,0,.35)");
  forma.setAttribute("stroke-width", "1.5");
  return forma;
}

// Agujeros de los tornillos del muro (detalle de fondo)
for (let fila = 20; fila < 520; fila += 40) {
  for (let col = 20; col < 400; col += 40) {
    const hoyo = document.createElementNS(NS, "circle");
    hoyo.setAttribute("cx", col + (fila % 80 === 20 ? 0 : 20));
    hoyo.setAttribute("cy", fila);
    hoyo.setAttribute("r", 2);
    hoyo.setAttribute("fill", "#1c1d21");
    svg.appendChild(hoyo);
  }
}

// Líneas y marcas de inicio de cada ruta (se ven solo al seleccionarla)
const lineas = {};
for (const [nombre, ruta] of Object.entries(RUTAS)) {
  const linea = document.createElementNS(NS, "polyline");
  linea.setAttribute("points", ruta.presas.map(([x, y]) => `${x},${y}`).join(" "));
  linea.setAttribute("class", "linea-ruta");
  linea.style.display = "none";
  svg.appendChild(linea);
  lineas[nombre] = linea;
}

// Presas
for (const [nombre, ruta] of Object.entries(RUTAS)) {
  ruta.presas.forEach(([x, y, r]) => {
    const presa = crearPresa(x, y, r, COLORES[nombre]);
    presa.classList.add("presa");
    presa.dataset.ruta = nombre;
    svg.appendChild(presa);
  });
}

const marca = document.createElementNS(NS, "text");
marca.setAttribute("class", "marca-inicio");
svg.appendChild(marca);

const botonesRuta = document.querySelectorAll("[data-ruta]:not(.presa)");
const descripcion = document.getElementById("rutaDescripcion");
const textoInicial = descripcion.textContent;

function mostrarRuta(nombre) {
  const yaActiva = contenedor.dataset.ruta === nombre;
  const elegida = yaActiva ? null : nombre; // clic de nuevo = deseleccionar

  contenedor.dataset.ruta = elegida ?? "";
  contenedor.classList.toggle("filtrando", Boolean(elegida));

  botonesRuta.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ruta === elegida)));
  svg.querySelectorAll(".presa").forEach((p) => p.classList.toggle("activa", p.dataset.ruta === elegida));
  Object.entries(lineas).forEach(([n, l]) => (l.style.display = n === elegida ? "" : "none"));

  if (elegida) {
    const ruta = RUTAS[elegida];
    const [x, y] = ruta.presas[0];
    marca.setAttribute("x", x + 26);
    marca.setAttribute("y", y + 4);
    marca.textContent = "inicio";
    descripcion.textContent = `${ruta.grado}: ${ruta.texto}`;
  } else {
    descripcion.textContent = textoInicial;
  }
}

botonesRuta.forEach((b) => b.addEventListener("click", () => mostrarRuta(b.dataset.ruta)));

// =========================================================
// 2. HORARIO DE CLASES CON FILTRO
// =========================================================
const CLASES = [
  { dia: "Lunes", hora: "19:30", nombre: "Bouldering desde cero", nivel: "inicial", cupos: 6 },
  { dia: "Martes", hora: "07:30", nombre: "Técnica de pies", nivel: "intermedio", cupos: 4 },
  { dia: "Martes", hora: "20:00", nombre: "Fuerza en tabla", nivel: "avanzado", cupos: 2 },
  { dia: "Miércoles", hora: "19:30", nombre: "Bouldering desde cero", nivel: "inicial", cupos: 8 },
  { dia: "Jueves", hora: "20:00", nombre: "Lectura de rutas", nivel: "intermedio", cupos: 5 },
  { dia: "Viernes", hora: "18:30", nombre: "Escalada para niñas y niños (8 a 12 años)", nivel: "inicial", cupos: 3 },
  { dia: "Sábado", hora: "10:00", nombre: "Bouldering desde cero", nivel: "inicial", cupos: 10 },
  { dia: "Sábado", hora: "12:00", nombre: "Proyectos V5+", nivel: "avanzado", cupos: 6 },
];

const tabla = document.getElementById("tablaClases");
const sinClases = document.getElementById("sinClases");
const botonesNivel = document.querySelectorAll("[data-nivel]");
const nombreNivel = { inicial: "Inicial", intermedio: "Intermedio", avanzado: "Avanzado" };

function mostrarClases(nivel) {
  const visibles = CLASES.filter((c) => nivel === "todos" || c.nivel === nivel);
  // Construimos las filas con DOM (no con innerHTML) para evitar inyectar HTML
  tabla.replaceChildren(
    ...visibles.map((c) => {
      const fila = document.createElement("tr");
      const celdas = [c.dia, c.hora, c.nombre, nombreNivel[c.nivel], c.cupos <= 3 ? `Quedan ${c.cupos}` : `${c.cupos} cupos`];
      celdas.forEach((texto, i) => {
        const td = document.createElement("td");
        if (i === 3) {
          const span = document.createElement("span");
          span.className = `nivel nivel--${c.nivel}`;
          span.textContent = texto;
          td.appendChild(span);
        } else {
          td.textContent = texto;
        }
        if (i === 4 && c.cupos <= 3) td.className = "cupos--pocos";
        fila.appendChild(td);
      });
      return fila;
    })
  );
  sinClases.hidden = visibles.length > 0;
  botonesNivel.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.nivel === nivel)));
}

botonesNivel.forEach((b) => b.addEventListener("click", () => mostrarClases(b.dataset.nivel)));
mostrarClases("todos");

// =========================================================
// 3. CALCULADORA DE PLANES
// =========================================================
const PRECIO_DIARIO = 9000;
const PRECIO_PACK = 75000; // 10 entradas, duran 3 meses
const PRECIO_MENSUAL = 45000;
const SEMANAS_POR_MES = 4.3;

const inputVisitas = document.getElementById("visitas");
const visitasTexto = document.getElementById("visitasTexto");
const checkEstudiante = document.getElementById("estudiante");
const listaOpciones = document.getElementById("opciones");
const pesos = (n) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n);

function calcularPlanes() {
  const porSemana = Number(inputVisitas.value);
  const visitasMes = Math.round(porSemana * SEMANAS_POR_MES);
  const mensual = checkEstudiante.checked ? PRECIO_MENSUAL * 0.8 : PRECIO_MENSUAL;

  const opciones = [
    { nombre: "Pase diario", total: visitasMes * PRECIO_DIARIO, detalle: `${visitasMes} entradas de ${pesos(PRECIO_DIARIO)}` },
    { nombre: "Pack de 10", total: Math.round((visitasMes / 10) * PRECIO_PACK), detalle: `${pesos(PRECIO_PACK / 10)} por entrada` },
    { nombre: "Mensual libre", total: mensual, detalle: checkEstudiante.checked ? "Con descuento de estudiante, ven cuando quieras" : "Ven todas las veces que quieras" },
  ];
  const mejor = Math.min(...opciones.map((o) => o.total));

  visitasTexto.textContent = porSemana;
  listaOpciones.replaceChildren(
    ...opciones.map((o) => {
      const li = document.createElement("li");
      li.className = "opcion" + (o.total === mejor ? " opcion--mejor" : "");
      if (o.total === mejor) {
        const sello = document.createElement("span");
        sello.className = "opcion__sello";
        sello.textContent = "Te conviene";
        li.appendChild(sello);
      }
      const h3 = document.createElement("h3");
      h3.textContent = o.nombre;
      const precio = document.createElement("p");
      precio.className = "opcion__precio";
      precio.textContent = pesos(o.total);
      const detalle = document.createElement("p");
      detalle.className = "opcion__detalle";
      detalle.textContent = `Al mes · ${o.detalle}`;
      li.append(h3, precio, detalle);
      return li;
    })
  );
}

inputVisitas.addEventListener("input", calcularPlanes);
checkEstudiante.addEventListener("change", calcularPlanes);
calcularPlanes();
