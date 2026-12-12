/* =====================================================================
   presupuesto.js — Programa de la Práctica 2 (Módulo IV)
   Presupuesto interactivo con el DOM y eventos.
   Se carga después de servicios.js (ambos con defer): aquí ya existe
   el arreglo SERVICIOS y el árbol del DOM está completo.

   Cómo trabajar este archivo:
   - Completa los TODO en orden, con la guía abierta: cada TODO tiene
     en la guía su explicación, un ejemplo y una comprobación.
   - Las funciones ya están declaradas con su nombre y sus parámetros:
     solo escribe su cuerpo. No cambies los nombres.
   - No uses innerHTML.
   ===================================================================== */
"use strict";

// Función pura de la Práctica 1 (ya resuelta)
function formatearPrecio(valor) {
  if (valor === null) {
    return "no aplica";
  }
  return `B/. ${valor.toFixed(2)}`;
}

// =====================================================================
// PASO 1 · Referencias y tabla de servicios
// =====================================================================

// TODO 1.1 Guarda en constantes los elementos de la página.
//   Ejemplo (ya escrito): la primera referencia.
const tablaServicios = document.querySelector("#tabla-servicios");

//   Escribe las otras nueve, con estos nombres (la guía trae la tabla completa):
//   sinResultados, filtroCategoria, filtroEspecie, buscar,
//   listaPlan, planVacio, totalPlan, formSolicitud, resumen
const sinResultados = document.querySelector("#sin-resultados");
const filtroCategoria = document.querySelector("#filtro-categoria");
const filtroEspecie = document.querySelector("#filtro-especie");
const buscar = document.querySelector("#buscar");
const listaPlan = document.querySelector("#lista-plan");
const planVacio = document.querySelector("#plan-vacio");
const totalPlan = document.querySelector("#total-plan");
const formSolicitud = document.querySelector("#form-solicitud");
const resumen = document.querySelector("#resumen");


const plan = []; // códigos de los servicios elegidos, sin repetir. Ej.: ["VAC-01", "CON-01"]

// 1.2 Función auxiliar YA RESUELTA: crea una celda <td> con su texto.
//   crearCelda("VAC-01")                → <td>VAC-01</td>
//   crearCelda("no aplica", "no-aplica") → <td class="no-aplica">no aplica</td>
function crearCelda(texto, clase) {
  const td = document.createElement("td");
  td.textContent = texto;
  if (clase) td.classList.add(clase);
  return td;
}

// TODO 1.3 crearFila(servicio): devuelve UN <tr> para un servicio.
//   Usa crearCelda cinco veces y crea a mano la celda del botón.
//   Sigue el molde de la guía (Paso 1.3).
function crearFila(servicio) {
  const fila = document.createElement("tr");
  fila.dataset.codigo = servicio.codigo;

  // Cinco celdas de texto. Los precios pasan por formatearPrecio.
  fila.append(
    crearCelda(servicio.codigo),
    crearCelda(servicio.nombre),
    crearCelda(servicio.categoria),
    crearCelda(formatearPrecio(servicio.precioPerro), servicio.precioPerro === null ? "no-aplica" : ""),
    crearCelda(formatearPrecio(servicio.precioGato), servicio.precioGato === null ? "no-aplica" : "")
  );

  // Sexta celda: el botón
  const boton = document.createElement("button");
  boton.type = "button";
  boton.dataset.codigo = servicio.codigo;
  const celdaBoton = document.createElement("td");
  celdaBoton.append(boton);
  fila.append(celdaBoton);

  // ¿Ya está en el plan?
  if (plan.includes(servicio.codigo)) {
    fila.classList.add("en-plan");
    boton.textContent = "En el plan";
    boton.disabled = true;
  } else {
    boton.textContent = "Agregar";
  }
  return fila;
}

// TODO 1.4 pintarTabla(): primera versión, sin filtros.
//   Convierte SERVICIOS en filas con map(crearFila) y colócalas con replaceChildren(...).
//   En el Paso 2.2 la completarás con los filtros.
function pintarTabla() {
  const categoria = filtroCategoria.value;           // "todas", "vacunas", …
  const texto = buscar.value.trim().toLowerCase();   // lo escrito, sin espacios, en minúsculas

  const visibles = SERVICIOS.filter((s) =>
    (categoria === "todas" || s.categoria === categoria) &&
    s.nombre.toLowerCase().includes(texto));

  tablaServicios.replaceChildren(...visibles.map(crearFila));
  sinResultados.hidden = visibles.length > 0;        // el aviso solo se ve si no queda ninguno

}

// =====================================================================
// PASO 2 · Filtros
// =====================================================================

// TODO 2.1 llenarCategorias(): una <option> por cada categoría distinta.
function llenarCategorias() {
  const categorias = [...new Set(SERVICIOS.map((s) => s.categoria))];
  const opciones = categorias.map((categoria) => {
    const opcion = document.createElement("option");
    opcion.value = categoria;        // lo que se lee con filtroCategoria.value
    opcion.textContent = categoria;  // lo que ve el usuario
    return opcion;
  });
  filtroCategoria.append(...opciones);

}

// TODO 2.2 Vuelve a pintarTabla() y agrégale los dos filtros (categoría y texto).

// TODO 2.3 Escribe aquí los tres addEventListener de los filtros.
filtroCategoria.addEventListener("change", pintarTabla);
buscar.addEventListener("input", pintarTabla);
filtroEspecie.addEventListener("change", pintarPlan);


// =====================================================================
// PASO 3 · Mi plan
// =====================================================================

// TODO 3.1 precioSegunEspecie(servicio): devuelve precioPerro o precioGato
//   según lo elegido en filtroEspecie.
function precioSegunEspecie(servicio) {
  return filtroEspecie.value === "perro" ? servicio.precioPerro : servicio.precioGato;
}

// TODO 3.2 pintarPlan(): lista del plan, aviso de plan vacío y total.
function pintarPlan() {
  // 1. De códigos a servicios completos
  const elegidos = plan.map((codigo) => SERVICIOS.find((s) => s.codigo === codigo));

  // 2. Un <li> por servicio
  const items = elegidos.map((servicio) => {
    const li = document.createElement("li");
    li.dataset.codigo = servicio.codigo;

    const precio = precioSegunEspecie(servicio);
    const texto = document.createElement("span");
    texto.textContent = precio === null
      ? `${servicio.nombre} · no aplica a esta especie`
      : `${servicio.nombre} · ${formatearPrecio(precio)}`;
    if (precio === null) texto.classList.add("no-suma");

    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.textContent = "Quitar";
    li.append(texto, quitar);
    return li;
  });
  listaPlan.replaceChildren(...items);

  // 3. Aviso de plan vacío: visible solo si no hay nada
  planVacio.hidden = plan.length > 0;

  // 4. Total
  const total = elegidos.reduce((suma, s) => suma + (precioSegunEspecie(s) ?? 0), 0);
  totalPlan.textContent = formatearPrecio(total);
}

// TODO 3.3 UN solo manejador "click" en tablaServicios para todos los «Agregar».
tablaServicios.addEventListener("click", (event) => {
  const boton = event.target.closest("button[data-codigo]");
  if (!boton) return;                      // el clic no fue en un botón

  const codigo = boton.dataset.codigo;     // "VAC-01"
  if (!plan.includes(codigo)) {            // sin repetir
    plan.push(codigo);
    pintarTabla();                         // para que la fila muestre «En el plan»
    pintarPlan();                          // para que se vea en «Mi plan»
  }
});

// TODO 3.4 UN solo manejador "click" en listaPlan para todos los «Quitar».
listaPlan.addEventListener("click", (event) => {
  const boton = event.target.closest("button");
  if (!boton) return;
  const codigo = boton.closest("li").dataset.codigo;
  plan.splice(plan.indexOf(codigo), 1);
  pintarTabla();
  pintarPlan();
});


// =====================================================================
// PASO 4 · Solicitud con validación
// =====================================================================

// TODO 4.1 Referencias a los cuatro campos y arreglo campos (ver la guía).
const { dueno, correo, mascota, fecha } = formSolicitud.elements;
const campos = [dueno, correo, mascota, fecha];

// TODO 4.2 mensajePara(campo): devuelve el texto del error según campo.validity,
//   o "" si el campo es válido.
function mensajePara(campo) {
  const v = campo.validity;
  if (v.valueMissing) return "Este dato es obligatorio.";
  if (v.typeMismatch) return "Escribe un correo válido, por ejemplo nombre@dominio.com.";
  if (v.tooShort) return `Escribe al menos ${campo.minLength} caracteres.`;
  if (v.customError) return campo.validationMessage;
  return "";                                  // sin errores

}

// TODO 4.3 mostrarError(campo): escribe el mensaje en el <span id="error-..."> del campo
//   y pone o quita la clase "invalido".
function mostrarError(campo) {
  document.querySelector(`#error-${campo.id}`).textContent = mensajePara(campo);
  campo.classList.toggle("invalido", !campo.validity.valid);

}

// TODO 4.4 revisarFecha(): la clínica no atiende los domingos (setCustomValidity).
function revisarFecha() {
  fecha.setCustomValidity("");                        // 1. limpiar siempre primero
  if (fecha.value) {                                  // 2. solo si eligió una fecha
    const dia = new Date(`${fecha.value}T12:00`).getDay();
    if (dia === 0) {
      fecha.setCustomValidity("La clínica no atiende los domingos. Elige otro día.");
    }
  }

}

// TODO 4.5 Manejador "input" en formSolicitud: revisa el campo que cambió.
formSolicitud.addEventListener("input", (event) => {
  if (event.target === fecha) revisarFecha();   // la fecha tiene su regla propia
  mostrarError(event.target);
});

// TODO 4.6 Manejador "submit" en formSolicitud: valida, arma la solicitud y muestra el resumen.
formSolicitud.addEventListener("submit", (event) => {
  event.preventDefault();

  // 1. Validar los campos
  revisarFecha();
  campos.forEach(mostrarError);
  if (!formSolicitud.checkValidity()) {
    campos.find((c) => !c.validity.valid).focus();
    resumen.textContent = "Revisa los datos marcados.";
    return;
  }

  // 2. El plan no puede estar vacío
  if (plan.length === 0) {
    resumen.textContent = "Agrega al menos un servicio a tu plan antes de enviar la solicitud.";
    return;
  }

  // 3. Armar la solicitud
  const datos = Object.fromEntries(new FormData(formSolicitud));
  const solicitud = {
    ...datos,                          // dueno, correo, mascota, fecha
    especie: filtroEspecie.value,
    servicios: [...plan],
    total: totalPlan.textContent,
  };
  console.log("Solicitud enviada:", solicitud);

  resumen.textContent =
    `Gracias, ${solicitud.dueno}. Recibimos la solicitud para ${solicitud.mascota} ` +
    `(${plan.length} servicio(s), ${solicitud.total}) para el ${solicitud.fecha}. ` +
    `Te escribiremos a ${solicitud.correo}.`;
  formSolicitud.reset();
});

// =====================================================================
// INICIO
// =====================================================================
// TODO Llama aquí, en este orden, a llenarCategorias(), pintarTabla() y pintarPlan().
//   (Ve descomentando cada línea cuando hayas escrito su función.)
llenarCategorias();
pintarTabla();
pintarPlan();
