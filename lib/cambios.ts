import type { Ausencia, DiaEspecial, Evento, Excepcion, Omitida } from "./types";

/**
 * Cambios puntuales sobre la rutina semanal (rutina.ts).
 * Se piden por el chat y se añaden aquí; Vercel despliega solo al subirlos a main.
 * Fechas en formato "AAAA-MM-DD". Borra las líneas de días que ya pasaron cuando quieras.
 */

/** Quién lleva o recoge a un niño un día concreto, o su hora. */
export const EXCEPCIONES: Excepcion[] = [
  // Lunes 14: los abuelos recogen a los dos; sobre las 17h Álvaro va a por ellos a Viveros
  { fecha: "2026-12-14", nino: "mateo", tipo: "recogida", responsables: ["goyo", "abuela"], nota: "Vais vosotros a por Mateo", detalle: "Recogéis a Jimena y a Mateo. Sobre las 17:00 Álvaro va a por ellos a Viveros." },
  // Martes 15: libres. Álvaro recoge a Jimena y van en coche a por Mateo y a Escolapias
  { fecha: "2026-12-15", nino: "jimena", tipo: "recogida", responsables: ["alvaro"], nota: "Álvaro la recoge al mediodía", detalle: "Álvaro recoge a Jimena y van en coche a por Mateo y de ahí a Escolapias." },
  { fecha: "2026-12-15", nino: "mateo", tipo: "recogida", responsables: ["alvaro"], nota: "Lo recoge Álvaro en coche", detalle: "Álvaro lo recoge en coche con Jimena y de ahí a Escolapias." },
  // Viernes 18: los abuelos recogen a los dos (importante que echen siesta)
  { fecha: "2026-12-18", nino: "jimena", tipo: "recogida", responsables: ["goyo", "abuela"], nota: "Importante que echen siesta", detalle: "Recogéis a Jimena y a Mateo, y que echen siesta. Luego Álvaro va a por Jimena a Viveros." },
  { fecha: "2026-12-18", nino: "mateo", tipo: "recogida", responsables: ["goyo", "abuela"], nota: "Importante que echen siesta", detalle: "Recogéis a Jimena y a Mateo, y que echen siesta." },
  // Lunes 21: los abuelos recogen a los dos y tienen la tarde libre (Álvaro los recoge para ir a ver a Papá Noel)
  { fecha: "2026-12-21", nino: "mateo", tipo: "recogida", responsables: ["goyo", "abuela"], nota: "Vais vosotros a por Mateo", detalle: "Recogéis a Jimena y a Mateo. Tarde libre: Álvaro os los recoge para ir a ver a Papá Noel." },
  // { fecha: "2026-11-20", nino: "jimena", tipo: "recogida", responsables: ["abuela"], nota: "Álvaro trabaja" },
  // { fecha: "2026-11-21", nino: "jimena", tipo: "recogida", hora: "13:00" }, // solo cambia la hora
];

/** Festivos o días sin cole (no se aplica la rutina). */
export const DIAS_ESPECIALES: DiaEspecial[] = [
  // Viaje a Oviedo: en principio hasta el 29-30
  ...["2026-12-23", "2026-12-24", "2026-12-25", "2026-12-26", "2026-12-27", "2026-12-28", "2026-12-29"].map((fecha) => ({
    fecha,
    titulo: "Los peques están en Oviedo",
    nota: "En principio vuelven el 29-30. Sin rutina estos días.",
  })),
  // { fecha: "2026-12-08", titulo: "Inmaculada", nota: "Sin cole" },
];

/** Planes sueltos. */
export const EVENTOS: Evento[] = [
  { fecha: "2026-12-14", hora: "17:00", titulo: "Álvaro recoge a Jimena y a Mateo en Viveros", responsables: ["alvaro", "goyo", "abuela"] },
  { fecha: "2026-12-18", hora: "17:00", titulo: "Álvaro recoge a Jimena en Viveros", detalle: "Le cambia la ropa y se la lleva al parque de bolas.", responsables: ["alvaro", "goyo", "abuela"] },
  { fecha: "2026-12-18", hora: "19:00", titulo: "Llevar a Mateo al Ellisium", detalle: "Si os parece, que se meta al parque una horita.", responsables: ["goyo", "abuela"] },
  // { fecha: "2026-11-22", hora: "10:00", titulo: "Los abuelos se quedan con los peques", responsables: ["goyo", "abuela"] },
];

/** Un niño que no va ese día (malo, vacaciones…). */
export const AUSENCIAS: Ausencia[] = [
  // { fecha: "2026-11-19", nino: "mateo", nota: "Malo" },
];

/** Tareas de la rutina que no aplican un día concreto. */
export const OMITIDAS: Omitida[] = [
  // Martes 15: los abuelos libres, no se usan los carros
  { fecha: "2026-12-15", texto: "carro" },
  // { fecha: "2026-11-19", hora: "09:00", texto: "Carro Beige" },
];
