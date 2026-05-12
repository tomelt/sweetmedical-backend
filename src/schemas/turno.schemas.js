import { z } from 'zod';
import EstadoTurno from '../models/estadoTurno.model.js';

export const ReservarTurnoReqSchema = z.object({
    medicoId: z.string().min(1),
    pacienteId: z.string().min(1),
    fechaHora: z.coerce.date(),
    sedeId: z.string().min(1),
    practicaId: z.string().min(1)
});

export const FiltroTurnosDisponibles = z.object({
    medicoId: z.string().optional(),
    practicaId: z.string().optional(),
    sedeId: z.string().optional(),
    fechaDesde: z.coerce.date().optional(),
    fechaHasta: z.coerce.date().optional()
});

export const ActualizarEstadoReqSchema = z.object({
    estado: z.enum(Object.values(EstadoTurno)),
    motivo: z.string().min(1).optional()
});