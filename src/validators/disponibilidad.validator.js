import { InvalidDisponibilidadError } from '../errors/medico.errores.js';
import { disponibilidadSchema } from "../schemas/disponibilidad.schema.js";

export class ZodDisponibilidadValidator {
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

export default new ZodDisponibilidadValidator();