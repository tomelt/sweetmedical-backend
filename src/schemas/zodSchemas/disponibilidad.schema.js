import z from 'zod';
import { sedeSchema } from './sede.schema.js';
import { semana } from './semana.schema.js';

export const disponibilidadSchema = z.object({
    diaSemana: z.enum(semana),
    horaDesde: z.iso.time({ precision: -1 }),
    horaHasta: z.iso.time({ precision: -1 }),
    sedeId: z.string().trim().min(1)
}); 