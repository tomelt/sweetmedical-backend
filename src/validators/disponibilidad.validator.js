import { InvalidDisponibilidadError } from '../errors/disponibilidad.errors.js';
import { disponibilidadSchema } from "../schemas/zodSchemas/disponibilidad.schema.js";

export default class ZodDisponibilidadValidator {
    constructor() { }

    validarDisponibilidad(unaDisponibilidad) {
        return disponibilidadSchema.parseAsync(unaDisponibilidad)
            .catch((zodErrors) => {
                throw new InvalidDisponibilidadError(unaDisponibilidad, zodErrors);
            });
    }

    validarDisponibilidadUpdate(unaDisponibilidadActualizada) {
        return disponibilidadSchema.partial().parseAsync(unaDisponibilidadActualizada)
            .catch((zodErrors) => {
                throw new InvalidDisponibilidadError(unaDisponibilidadActualizada, zodErrors);
            });
    }
}