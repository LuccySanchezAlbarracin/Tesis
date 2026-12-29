/*
 * IMPORTANTE:
 * Sustituye cada texto entre las marcas PEGAR CADENA por la cadena COMPLETA
 * correspondiente. Conserva las comillas invertidas `...` que delimitan el texto.
 * No borres las comillas internas de las consultas.
 */

const paginas = [
  {
    titulo: "Scopus",
    descripcion: "Consulta utilizada en la base de datos Scopus.",
    cadena: `PEGAR AQUÍ LA CADENA COMPLETA DE SCOPUS`
  },
  {
    titulo: "IEEE Xplore",
    descripcion: "Consulta utilizada en la base de datos IEEE Xplore.",
    cadena: `PEGAR AQUÍ LA CADENA COMPLETA DE IEEE XPLORE`
  },
  {
    titulo: "ACM Digital Library",
    descripcion: "Consulta utilizada en ACM Digital Library.",
    cadena: `PEGAR AQUÍ LA CADENA COMPLETA DE ACM DIGITAL LIBRARY`
  }
];

let paginaActual = 0;

const titulo = document.getElementById("titulo");
const contador = document.getElementById("contador");
const instruccion = document.getElementById("instruccion");
const cadena = document.getElementById("cadena");
const anterior = document.getElementById("anterior");
const siguiente = document.getElementById("siguiente");
const copiar = document.getElementById("copiar");
const pestanas = [...document.querySelectorAll(".pestana")];
const puntos = [...document.querySelectorAll(".punto")];

function mostrarPagina(indice) {
  paginaActual = Math.max(0, Math.min(indice, paginas.length - 1));
  const pagina = paginas[paginaActual];

  titulo.textContent = pagina.titulo;
  contador.textContent = `PÁGINA ${paginaActual + 1} DE ${paginas.length}`;
  instruccion.textContent = pagina.descripcion;
  cadena.textContent = pagina.cadena;

  anterior.disabled = paginaActual === 0;
  siguiente.disabled = paginaActual === paginas.length - 1;

  pestanas.forEach((boton, i) => {
    boton.classList.toggle("activa", i === paginaActual);
    if (i === paginaActual) boton.setAttribute("aria-current", "page");
    else boton.removeAttribute("aria-current");
  });

  puntos.forEach((punto, i) => {
    punto.classList.toggle("seleccionado", i === paginaActual);
  });

  copiar.textContent = "Copiar cadena";
}

anterior.addEventListener("click", () => mostrarPagina(paginaActual - 1));
siguiente.addEventListener("click", () => mostrarPagina(paginaActual + 1));

pestanas.forEach(boton => {
  boton.addEventListener("click", () => mostrarPagina(Number(boton.dataset.page)));
});

puntos.forEach(punto => {
  punto.addEventListener("click", () => mostrarPagina(Number(punto.dataset.page)));
});

copiar.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(paginas[paginaActual].cadena);
    copiar.textContent = "¡Copiada!";
    setTimeout(() => { copiar.textContent = "Copiar cadena"; }, 1600);
  } catch {
    copiar.textContent = "No se pudo copiar";
  }
});

document.addEventListener("keydown", evento => {
  if (evento.key === "ArrowLeft") mostrarPagina(paginaActual - 1);
  if (evento.key === "ArrowRight") mostrarPagina(paginaActual + 1);
});

mostrarPagina(0);
