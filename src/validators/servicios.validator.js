import z from 'zod';
import { InvalidEspecialidadError, InvalidPracticaError } from "../errors/servicio.errores.js"

export default class ServiciosValidador {
    especialidadSchema = z.object({
        nombre: z.string().trim().min(1),
        practicas: z.array(z.object({
            _id: z.string(),
            nombre: z.string()
        })).optional()
    });

    practicaSchema = z.object({
    nombre: z.string().trim().min(1),
    costo: z.number().positive(),
    codigo: z.number().int().positive(),
    duracionTurnoEnMins: z.number().int().positive()
});

    validarEspecialidad(unaEspecialidad) {
        const resultadoEspecialidad = this.especialidadSchema.safeParse(unaEspecialidad);
        if (!resultadoEspecialidad.success) {
            throw new InvalidEspecialidadError(unaEspecialidad);
        }
        return resultadoEspecialidad.data;
    }

    validarPractica(unaPractica) {
        const resultadoPractica = this.practicaSchema.safeParse(unaPractica);
        if (!resultadoPractica.success) {
            throw new InvalidPracticaError(unaPractica);
        }
        return resultadoPractica.data;
    }
}
