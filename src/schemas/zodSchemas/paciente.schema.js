import { z } from "zod";

export const pacienteSchema = z.object({
    usuario: z.string(),
    dni: z.string(),
    nombre: z.string(),
    apellido: z.string(),
    obraSocial: z.string(),
    plan: z.string(),
});