import { z } from 'zod';
import NivelCobertura from '../../models/nivelCobertura.model.js';

const coberturaPracticaSchema = z.object({
    practica: z.string(),
    nivelCobertura: z.enum(Object.values(NivelCobertura)),
    porcentajeCobertura: z.number().min(0).max(100),
});

export const planSchema = z.object({
    nombre: z.string(),
    obraSocial: z.string(),
    coberturas: z.array(coberturaPracticaSchema).default([]),
});
