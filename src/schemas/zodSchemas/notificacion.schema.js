import { z } from "zod";

export const notificacionSchema = z.object({
  remitente: z.string().min(1),
  mensaje: z.string().trim().min(1),
});


export const filtroNotificacionSchema = z.object({
  leida: z.enum(["true", "false"]).optional(),
});

