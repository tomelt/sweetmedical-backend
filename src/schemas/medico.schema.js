import z from 'zod';

export const medicoSchema = z.object({
    nombre: z.string(),
    matricula: z.int()
});

export default medicoSchema;