import z from 'zod';

export const modificacionPracticaSchema = z.object({
    duracionTurnoEnMins: z.number().int().positive().optional(),
    costo: z.number().positive().optional()
}) .refine(data => Object.keys(data).length > 0);