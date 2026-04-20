import * as z from "zod";

const semana = [
  "LUNES",
  "MARTES",
  "MIERCOLES",
  "JUEVES",
  "VIERNES",
  "SABADO",
  "DOMINGO",
];

//Si rompe es por el id
export const paramsSchema = z.object({
  id: z.coerse.number().positive().int(),
});

export const querySchema = z.object({
  diaSemana: z.enum(semana),
});

//Deberia llamarse horarioSchema
export const horarioSchema = z.object({
  horarioDesde: z.iso.time({ precision: -1 }),
  horarioHasta: z.iso.time({ precision: -1 }),
});

//Create
//No deberia llamarse disponibilidadSchema
export const disponibilidadSchema = z.object({
  diaSemana: z.enum(semana),
  horaDesde: z.iso.time({ precision: -1 }),
  horaHasta: z.iso.time({ precision: -1 }),
});
