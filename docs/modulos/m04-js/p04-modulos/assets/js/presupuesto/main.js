/* main.js — Punto de entrada del presupuesto (Práctica 4).
   Solo importa, conecta y arranca: no contiene lógica propia.
   Paso 5. Completa los TODO con la guía abierta. */

// TODO 5.1 Los cuatro import.
import { obtenerServicios } from "./api.js";
import { crearEstado, mensajeDeError } from "./estado.js";
import { iniciarTabla, usarServicios, pintarPlan } from "./tabla.js";
import { iniciarSolicitud, botonEnviar } from "./solicitud.js";


// TODO 5.2 El objeto estado, creado con crearEstado({ ... }).
const estado = crearEstado({
   contenedor: document.querySelector("#estado-carga"),
   mensaje: document.querySelector("#mensaje-carga"),
   reintentar: document.querySelector("#btn-reintentar"),
   controles: [
      document.querySelector("#filtro-categoria"),
      document.querySelector("#filtro-especie"),
      document.querySelector("#buscar"),
      botonEnviar,                       // el botón de enviar que exporta solicitud.js
   ],
});

// TODO 5.3 cargarServicios(): usa obtenerServicios, usarServicios y el objeto estado.
async function cargarServicios() {
   estado.cargando();
   try {
      usarServicios(await obtenerServicios());
      estado.listo();
   } catch (error) {
      console.error("No se pudieron cargar los servicios:", error);
      estado.error(mensajeDeError(error));
   }
}

// TODO 5.4 Arranque: Reintentar, iniciarTabla(), iniciarSolicitud(), pintarPlan()
//   y, al final, cargarServicios().
document.querySelector("#btn-reintentar").addEventListener("click", cargarServicios);
iniciarTabla();
iniciarSolicitud();
pintarPlan();
cargarServicios();
