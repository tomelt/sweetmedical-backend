export const practicaSchema = z.object({
    codigo: z.number().positive(),
    nombre : z.string(),
    duracionTurnoEnMins: z.number().int().positive(),
    costo: z.number().positive()
}); 