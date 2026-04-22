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

export const paramsSchema = z.string();

export const querySchema = z.enum(semana);

export const horarioSchema = z.object({
  horaDesde: z.iso.time({ precision: -1 }),
  horaHasta: z.iso.time({ precision: -1 }),
});

//LE AGREGO LA SEDE
export const sedeSchema = z.object({
  id: z.number(),
  nombre: z.string(),
  direccion: z.string(),
});

export const disponibilidadSchema = z.object({
  diaSemana: z.enum(semana),
  horaDesde: z.string().includes(":"),
  horaHasta: z.string().includes(":"),
  sede: sedeSchema
});