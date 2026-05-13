import z from 'zod';

export const modificacionPracticaSchema = z.object({
    duracionTurnoEnMins: z.number().int().positive().optional(),
    costo: z.number().positive().optional(),
    codigo: z.string().min(1).optional()
}) .refine(data => Object.keys(data).length > 0);