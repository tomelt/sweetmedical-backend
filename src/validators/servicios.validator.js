import z from 'zod';
import { InvalidEspecialidadError, InvalidPracticaError } from "../errors/servicio.errores.js"

export default class ServiciosValidador {
    especialidadSchema = z.object({
        nombre: z.string().trim().min(1),
        practicas: z.array(z.object({
            _id: z.string()
        })).optional()
    });

    practicaSchema = z.object({
        nombre: z.string().trim().min(1),
        codigo: z.number().int().positive(),
    });

    nuevaPracticaSchema = z.object({
        _id: z.string()
    });

    validarEspecialidad(unaEspecialidad) {
        const resultadoEspecialidad = this.especialidadSchema.safeParse(unaEspecialidad);
        if (!resultadoEspecialidad.success) {
            throw new InvalidEspecialidadError(unaEspecialidad, resultadoEspecialidad.error);
        }
        return resultadoEspecialidad.data;
    }

    validarPractica(unaPractica) {
        const resultadoPractica = this.practicaSchema.safeParse(unaPractica);
        if (!resultadoPractica.success) {
            throw new InvalidPracticaError(unaPractica, resultadoPractica.error);
        }
        return resultadoPractica.data;
    }

    validarNuevaPractica(unaPractica) {
        const resultadoPractica = this.nuevaPracticaSchema.safeParse(unaPractica);
        if (!resultadoPractica.success) {
            throw new InvalidPracticaError(unaPractica, resultadoPractica.error);
        }
        return resultadoPractica.data;
    }
}
