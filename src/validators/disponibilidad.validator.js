import { InvalidDisponibilidadError } from '../errors/disponibilidad.errors.js';
import { disponibilidadSchema } from "../schemas/zodSchemas/disponibilidad.schema.js";

export default class ZodDisponibilidadValidator {
    constructor() {}

    validarDisponibilidad(unaDisponibilidad) {
        return disponibilidadSchema.parseAsync(unaDisponibilidad)
        .catch(() => {
            throw new InvalidDisponibilidadError(unaDisponibilidad);
        });
    }

    validarDisponibilidadUpdate(unaDisponibilidadActualizada){
        return disponibilidadSchema.partial().parseAsync(unaDisponibilidadActualizada)
            .catch(() => {
                throw new InvalidDisponibilidadError(unaDisponibilidadActualizada);
        });
    }
}