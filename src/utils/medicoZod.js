import * as z from "zod";
import { DiaSemana } from "../models/DiaSemana.js";

export const paramsSchema = z.object({
  id: z.coerse.number().positive().int(),
});

export const querySchema = z.object({
  diaSemana: z.enum([
    "LUNES",
    "MARTES",
    "MIERCOLES",
    "JUEVES",
    "VIERNES",
    "SABADO",
    "DOMINGO",
  ]),
});

export const bodySchema = z.object({
  horarioDesde: z.iso.time({ precision: -1 }),
  horarioHasta: z.iso.time({ precision: -1 }),
});

//Create
export const horarioSchema = z.object({
  diaSemana: z.enum([
    "LUNES",
    "MARTES",
    "MIERCOLES",
    "JUEVES",
    "VIERNES",
    "SABADO",
    "DOMINGO",
  ]),
  horaDesde: z.iso.time({ precision: -1 }),
  horaHasta: z.iso.time({ precision: -1 }),
});
