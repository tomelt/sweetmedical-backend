import { z } from "zod";

export const obraSocialSchema = z.object({
    nombre: z.string(),
    planes: z.array(z.string()).optional()
});