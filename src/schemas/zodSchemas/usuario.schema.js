import { z } from "zod";

export const usuarioSchema = z.object({
    nombreUsuario: z.string(),
    contrasenia: z.string().min(3),
    rol: z.enum(['paciente', 'medico']),
});