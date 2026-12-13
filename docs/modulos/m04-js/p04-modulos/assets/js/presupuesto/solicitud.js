/* solicitud.js — Formulario de solicitud con validación.
   Práctica 4 · Paso 4.2. Casi todo se COPIA de tu Práctica 3. */
import * as plan from "./plan.js";
import { totalTexto, especie } from "./tabla.js";

// TODO 4.2a Copia aquí las referencias del formulario:
//   formSolicitud, resumen, los cuatro campos y el arreglo campos.
const formSolicitud = document.querySelector("#form-solicitud");
const resumen = document.querySelector("#resumen");
const { dueno, correo, mascota, fecha } = formSolicitud.elements;
const campos = [dueno, correo, mascota, fecha];

// TODO 4.2b Copia el cuerpo de estas tres funciones (sin cambios).
function mensajePara(campo) {
   const v = campo.validity;
   if (v.valueMissing) return "Este dato es obligatorio.";
   if (v.typeMismatch) return "Escribe un correo válido, por ejemplo nombre@dominio.com.";
   if (v.tooShort) return `Escribe al menos ${campo.minLength} caracteres.`;
   if (v.customError) return campo.validationMessage;
   return "";
}

function mostrarError(campo) {
   document.querySelector(`#error-${campo.id}`).textContent = mensajePara(campo);
   campo.classList.toggle("invalido", !campo.validity.valid);
}

function revisarFecha() {
   fecha.setCustomValidity("");
   if (fecha.value) {
      const dia = new Date(`${fecha.value}T12:00`).getDay();
      if (dia === 0) {
         fecha.setCustomValidity("La clínica no atiende los domingos. Elige otro día.");
      }
   }
}

// TODO 4.2c Mueve DENTRO de esta función los dos listeners del formulario
//   ("input" y "submit"). Cambios: plan.length → plan.listar().length,
//   [...plan] → plan.listar(), filtroEspecie.value → especie(),
//   totalPlan.textContent → totalTexto().
export function iniciarSolicitud() {
   formSolicitud.addEventListener("input", (event) => {
      if (event.target === fecha) revisarFecha();
      mostrarError(event.target);
   });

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
      if (plan.listar().length === 0) {
         resumen.textContent = "Agrega al menos un servicio a tu plan antes de enviar la solicitud.";
         return;
      }

      // 3. Armar la solicitud
      const datos = Object.fromEntries(new FormData(formSolicitud));
      const solicitud = {
         ...datos,
         especie: especie(),
         servicios: plan.listar(),
         total: totalTexto(),
      };
      console.log("Solicitud enviada:", solicitud);

      resumen.textContent =
         `Gracias, ${solicitud.dueno}. Recibimos la solicitud para ${solicitud.mascota} ` +
         `(${solicitud.servicios.length} servicio(s), ${solicitud.total}) para el ${solicitud.fecha}. ` +
         `Te escribiremos a ${solicitud.correo}.`;
      formSolicitud.reset();
   });
}

// TODO 4.2d Exporta el botón de enviar, para que main.js lo deshabilite durante la carga:
//   export const botonEnviar = formSolicitud.querySelector("button");
export const botonEnviar = formSolicitud.querySelector("button");