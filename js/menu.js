document.addEventListener("DOMContentLoaded", () => {
  const contenedorMenu = document.getElementById("menu-opciones");
  if (!contenedorMenu) return;

  const opciones = [
    { texto: "Servicios", destino: "#servicios" },
    { texto: "Comparativa de precios", destino: "#comparativa" },
    { texto: "Horarios y contacto", destino: "#contacto" }
  ];

  const botones = [];

  function mostrarSeccion(selectorDestino) {
    const secciones = document.querySelectorAll(".seccion-panel");
    secciones.forEach((sec) => {
      const coincide = `#${sec.id}` === selectorDestino;
      sec.hidden = !coincide;
      sec.classList.toggle("activa", coincide);
    });
  }

  function marcarActivo(indiceSeleccionado, desplazar = false) {
    botones.forEach((btn, idx) => {
      const esActivo = idx === indiceSeleccionado;
      btn.classList.toggle("activo", esActivo);
      btn.setAttribute("aria-pressed", esActivo ? "true" : "false");
    });

    const opcionActual = opciones[indiceSeleccionado];
    if (!opcionActual) return;

    mostrarSeccion(opcionActual.destino);

    if (desplazar) {
      const seccion = document.querySelector(opcionActual.destino);
      if (seccion) {
        seccion.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  opciones.forEach((opcion, indice) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "menu-cuadrado";
    boton.textContent = opcion.texto;
    boton.dataset.destino = opcion.destino;
    boton.setAttribute("aria-pressed", "false");

    boton.addEventListener("click", () => {
      marcarActivo(indice, true);
    });

    contenedorMenu.appendChild(boton);
    botones.push(boton);
  });

  // Predeterminado al cargar por primera vez: Servicios (índice 0), sin hacer scroll brusco
  marcarActivo(0, false);
});