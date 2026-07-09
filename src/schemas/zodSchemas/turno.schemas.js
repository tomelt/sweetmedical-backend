import { z } from 'zod';
import EstadoTurno from '../../models/estadoTurno.model.js';

export const ReservarTurnoReqSchema = z.object({
    userId: z.string().min(1),
    medico: z.string().min(1),
    fechaHora: z.coerce.date(),
    sede: z.string().min(1),
    practica: z.string().min(1)
});

export const FiltroTurnosDisponibles = z.object({
    userId: z.string().min(1),
    medico: z.string().optional(),
    practica: z.string().optional(),
    sede: z.string().optional(),
    fechaDesde: z.coerce.date().optional(),
    fechaHasta: z.coerce.date().optional()
});

export const ActualizarEstadoReqSchema = z.object({
    estado: z.enum(Object.values(EstadoTurno)),
    motivo: z.string().min(1),
    usuarioId: z.string().min(1)
});