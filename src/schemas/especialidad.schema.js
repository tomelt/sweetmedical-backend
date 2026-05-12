import z from 'zod';
import { practicaSchema } from "./practica.schema.js";

//TODO: VER DONDE SE USA O ELIMINAR
export const especialidadSchema = z.object({
    nombre: z.string(),
    practicas: z.array(practicaSchema).optional()
}); 