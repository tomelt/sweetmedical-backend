import { z } from 'zod';

export const ReservarTurnoReqSchema = z.object({
    medicoId: z.string().min(1),
    pacienteId: z.string().min(1),
    fechaHora: z.coerce.date(),
    sedeId: z.string().min(1),
    practicaId: z.string().min(1)
});

export const TurnosDisponiblesReqSchema = z.object({
    medicoId: z.string().min(1),
    practicaId: z.string().min(1),
    fechaDesde: z.coerce.date().optional(),
    fechaHasta: z.coerce.date().optional()
});