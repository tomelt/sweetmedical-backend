import * as z from "zod";
import diaSemana from "../../models/DiaSemana";

export const paramsSchema = z.object({
  id: z.corse.number().positive().int(),
  diaSemana: z.enum(diaSemana),
});

export const bodySchema = z.object({
  horarioDesde: z.iso.time({ precision: -1 }),
  horarioHasta: z.iso.time({ precision: -1 }),
});
