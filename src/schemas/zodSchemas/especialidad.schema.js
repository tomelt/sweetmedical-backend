import { practicaSchema } from "./practica.schema.js";
export const especialidadSchema = z.object({
    nombre: z.string(),
    practicas: z.array(practicaSchema).optional()
}); 