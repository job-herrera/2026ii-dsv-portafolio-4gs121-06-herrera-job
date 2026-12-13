/* estado.js — Función fábrica para la región de estado de la carga.
   Práctica 4 · Paso 3. Completa los TODO con la guía abierta. */

// TODO 3.1 crearEstado: recibe los cuatro elementos y DEVUELVE un objeto
//   con tres métodos: cargando(texto), listo() y error(texto).
export function crearEstado({ contenedor, mensaje, reintentar, controles }) {
   function habilitar(activo) {                    // auxiliar privada
      controles.forEach((control) => { control.disabled = !activo; });
   }

   // TODO 3.2 mensajeDeError(error): devuelve el texto para el usuario según
   //   el tipo de error (TypeError, SyntaxError u otro). Es el if...else if
   //   del catch de tu Práctica 3, pero con return.
   return {
      cargando(texto = "Cargando servicios…") {
         contenedor.classList.remove("con-error");
         mensaje.textContent = texto;
         reintentar.hidden = true;
         habilitar(false);
      },
      listo() {
         mensaje.textContent = "";                   // sin mensaje, el recuadro se oculta
         habilitar(true);
      },
      error(texto) {
         contenedor.classList.add("con-error");
         mensaje.textContent = texto;
         reintentar.hidden = false;
         habilitar(true);
      },
   };
}

export function mensajeDeError(error) {
   if (error instanceof TypeError) {
      return "No se pudo conectar para leer los servicios. " +
         "Revisa que la página se abra con un servidor (http://), no con doble clic.";
   }
   if (error instanceof SyntaxError) {
      return "El archivo de servicios no tiene un formato JSON válido.";
   }
   return `No se pudieron leer los servicios: ${error.message}.`;
}