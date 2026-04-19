import * as z from "zod";
import { DiaSemana } from "../models/DiaSemana.js";

export const paramsSchema = z.object({
  //id: z.corse.number().positive().int(),
  //diaSemana: z.enum(diaSemana),
});

export const bodySchema = z.object({
  horarioDesde: z.iso.time({ precision: -1 }),
  horarioHasta: z.iso.time({ precision: -1 }),
});

export const horarioSchema = z.object({
  diaSemana: z.enum(["LUNES", "MARTES", "MIERCOLES", "JUEVES", "VIERNES", "SABADO", "DOMINGO"]),
  horaDesde: z.string().includes(":"),
  horaHasta: z.string().includes(":")
})