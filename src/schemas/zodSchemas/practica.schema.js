import z from 'zod';

export const practicaSchema = z.object({
    practicaId: z.string(),
    especialidadId: z.string(),
    duracionTurnoEnMins: z.number().int().positive(),
    costo: z.number().positive()
}); 