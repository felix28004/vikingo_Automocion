document.addEventListener("DOMContentLoaded", () => {
  const contenedorMenu = document.getElementById("menu-opciones");
  const contenedorContenido = document.getElementById("contenido-seccion");
  if (!contenedorMenu || !contenedorContenido) return;

  const opciones = [
    { texto: "Servicios", archivo: "../html/servicios.html" },
    { texto: "Comparativa de precios", archivo: "../html/comparativa.html" },
    { texto: "Horarios y contacto", archivo: "../html/contacto.html" },
    { texto: "ITV", archivo: "../html/itv.html" }
  ];

  const botones = [];
  let peticionActual = 0;

  async function cargarArchivoHtml(ruta) {
    const idPeticion = ++peticionActual;
    contenedorContenido.classList.add("cargando");

    try {
      const respuesta = await fetch(ruta, { cache: "no-store" });
      if (!respuesta.ok) {
        throw new Error(`Error ${respuesta.status} al cargar ${ruta}`);
      }
      const html = await respuesta.text();

      // Evita que una respuesta lenta pise otra pestaña pulsada después
      if (idPeticion !== peticionActual) return;

      contenedorContenido.innerHTML = html;
    } catch (error) {
      if (idPeticion !== peticionActual) return;
      contenedorContenido.innerHTML =
        "<p class=\"aviso-error\">No se ha podido cargar el contenido. Comprueba que el archivo exista y que estés viendo la web desde un servidor o Vercel.</p>";
      console.error(error);
    } finally {
      if (idPeticion === peticionActual) {
        contenedorContenido.classList.remove("cargando");
      }
    }
  }

  function seleccionarOpcion(indice) {
    const opcion = opciones[indice];
    if (!opcion) return;

    botones.forEach((btn, idx) => {
      const esActivo = idx === indice;
      btn.classList.toggle("activo", esActivo);
      btn.setAttribute("aria-pressed", esActivo ? "true" : "false");
    });

    cargarArchivoHtml(opcion.archivo);
  }

  opciones.forEach((opcion, indice) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "menu-cuadrado";
    boton.textContent = opcion.texto;
    boton.setAttribute("aria-pressed", "false");

    boton.addEventListener("click", () => {
      seleccionarOpcion(indice);
    });

    contenedorMenu.appendChild(boton);
    botones.push(boton);
  });

  // Cargar "Servicios" al entrar por primera vez
  seleccionarOpcion(0);
});