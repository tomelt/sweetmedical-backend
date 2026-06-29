import z from 'zod';

export const medicoSchema = z.object({
    usuario: z.string(),
    nombre: z.string(),
    matricula: z.string()
});