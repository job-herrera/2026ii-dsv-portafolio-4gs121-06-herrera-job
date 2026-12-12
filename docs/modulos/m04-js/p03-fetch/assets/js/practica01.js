/* =====================================================================
   practica01.js — Programa principal de la Práctica 1 (Módulo IV)
   Datos de ConSentidos en JavaScript.
   Se carga después de salida.js y servicios.js (los tres con defer),
   así que aquí ya existen la función mostrar() y la constante SERVICIOS.

   Cómo trabajar este archivo:
   - Completa los TODO en orden, con la guía abierta: cada TODO tiene en
     la guía su explicación, un ejemplo o molde y una comprobación.
   - Respeta los nombres que ya vienen escritos (formatearPrecio, Cita…).
   - Reglas: const por defecto, === siempre, nada de var.
   ===================================================================== */
"use strict";

// =====================================================================
// PASO 1 · Revisar los datos
// =====================================================================
// TODO 1.2 Muestra SERVICIOS en la consola como tabla.
console.table(SERVICIOS);

// TODO 1.3 Escribe en la página cuántos servicios hay, con mostrar().
mostrar("Servicios registrados", `La clínica ofrece ${SERVICIOS.length} servicios.`);


// =====================================================================
// PASO 2 · Función pura para el formato de precio
// =====================================================================
// TODO 2.1 formatearPrecio(valor):
//   formatearPrecio(18)   → "B/. 18.00"
//   formatearPrecio(null) → "no aplica"
function formatearPrecio(valor) {
  if (valor === null) {
    return "no aplica";
  }
  return `B/. ${valor.toFixed(2)}`;
}


// =====================================================================
// PASO 3 · filter + map: servicios de una categoría
// =====================================================================
// TODO 3.1 La categoría elegida, en una constante.
const CATEGORIA = "vacunas";
// TODO 3.2 filter: los servicios de esa categoría.
const deLaCategoria = SERVICIOS.filter((servicio) => servicio.categoria === CATEGORIA);

// TODO 3.3 map: cada servicio convertido en una línea de texto.
const lineas = deLaCategoria.map(({ nombre, precioPerro, precioGato, duracionMin }) =>
  `${nombre} · perro ${formatearPrecio(precioPerro)} · gato ${formatearPrecio(precioGato)} · ${duracionMin} min`
);

// TODO 3.4 Muestra las líneas con mostrar().
mostrar(`Servicios de la categoría «${CATEGORIA}»`, lineas);


// =====================================================================
// PASO 4 · reduce: costo de un plan de vacunación
// =====================================================================
// TODO 4.1 El plan: un arreglo de códigos.
const PLAN_CACHORRO = ["VAC-02", "VAC-02", "VAC-04", "VAC-01"];
// TODO 4.2 De códigos a servicios con map + find.
const dosisDelPlan = PLAN_CACHORRO.map((codigo) => SERVICIOS.find((servicio) => servicio.codigo === codigo));

// TODO 4.3 El total con reduce.
const totalPlan = dosisDelPlan.reduce((total, servicio) => total + servicio.precioPerro, 0);

// TODO 4.4 Muestra cada dosis y el total.
mostrar("Plan de vacunación de un cachorro", [
  ...dosisDelPlan.map((servicio, i) => `Dosis ${i + 1}: ${servicio.nombre} · ${formatearPrecio(servicio.precioPerro)}`),
  `Total del plan: ${formatearPrecio(totalPlan)}`,
]);


// =====================================================================
// PASO 5 · Clase Cita con estado privado y validación
// =====================================================================
class Cita {
  // TODO 5.1 Campo privado #estado, que empieza en "pendiente".
  #estado = "pendiente";

  constructor(mascota, codigoServicio, fecha) {
    // TODO 5.2 Validar los tres datos con throw y guardarlos.
    if (!mascota?.trim()) {
      throw new Error("Falta el nombre de la mascota");
    }
    const servicio = SERVICIOS.find((s) => s.codigo === codigoServicio);
    if (!servicio) {
      throw new Error(`El servicio ${codigoServicio} no existe`);
    }
    if (!fecha) {
      throw new RangeError("La cita necesita una fecha");
    }
    this.mascota = mascota.trim();
    this.servicio = servicio;                   // se guarda el objeto completo
    this.fecha = fecha;

  }

  // TODO 5.3 getter estado, método confirmar() y método resumen().
  get estado() {                                // 5.3: getter, confirmar y resumen
    return this.#estado;
  }
  confirmar() {
    this.#estado = "confirmada";
  }

  resumen() {
    return `${this.mascota} · ${this.servicio.nombre} · ${this.fecha} · ${this.#estado}`;
  }
}


// =====================================================================
// PASO 6 · try...catch: una cita válida y dos inválidas
// =====================================================================
// TODO 6.1 Las tres solicitudes de prueba.
const solicitudes = [
  ["Luna", "CON-01", "2026-12-10"],   // válida
  ["Rocky", "PEL-99", "2026-12-11"],  // servicio inexistente
  ["Kira", "VAC-03", ""],             // sin fecha
];

// TODO 6.2 Recorrerlas con for...of y try...catch.
for (const [mascota, codigo, fecha] of solicitudes) {
  try {
    const cita = new Cita(mascota, codigo, fecha);
    cita.confirmar();
    mostrar("Cita registrada", cita.resumen());
  } catch (error) {
    console.error(`${error.name}: ${error.message}`);
    mostrar("No se pudo registrar la cita", `${mascota}: ${error.message}`, "error");
  }
}


