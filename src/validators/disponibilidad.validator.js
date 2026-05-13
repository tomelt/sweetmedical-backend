import { InvalidDisponibilidadError } from '../errors/medico.errores.js';
import { disponibilidadSchema } from "../schemas/disponibilidad.schema.js";

export default class ZodDisponibilidadValidator {
    constructor() { }

    validarDisponibilidad(unaDisponibilidad) {
        const resultadoDisponibilidad = disponibilidadSchema.safeParse(unaDisponibilidad)
        if (!resultadoDisponibilidad.success) {
            throw new InvalidDisponibilidadError(unaDisponibilidad);
        }
        return resultadoDisponibilidad.data;
    }

    validarDisponibilidadUpdate(unaDisponibilidadActualizada) {
        const resultadoDisponibilidad = disponibilidadSchema.partial().safeParse(unaDisponibilidadActualizada)
        if (!resultadoDisponibilidad.success) {
            throw new InvalidDisponibilidadError(unaDisponibilidadActualizada);
        }
        return resultadoDisponibilidad.data;
    }

}

