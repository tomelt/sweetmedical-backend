import z from 'zod';

export const practicaSchema = z.object({
    _id: z.string(),
    codigo: z.number().positive(),
    nombre : z.string(),
    duracionTurnoEnMins: z.number().int().positive(),
    costo: z.number().positive()
}); 