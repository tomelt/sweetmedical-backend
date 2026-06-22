import z from 'zod';

export const practicaSchema = z.object({
    _id: z.string(),
    especialidadId: z.string(),
    duracionTurnoEnMins: z.number().int().positive(),
    costo: z.number().positive()
}); 