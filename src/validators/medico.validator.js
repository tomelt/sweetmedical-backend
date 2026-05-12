import { medicoSchema } from "../schemas/zodSchemas/medico.schema.js";
import { InvalidMedicoError } from "../errors/medico.errores.js";

export class ZodMedicoValidator {
    constructor() {}

    validarMedico(unMedico) {
        return medicoSchema.parseAsync(unMedico)
        .catch(() => {
            throw new InvalidMedicoError(unMedico);
        });
    }   


}

export default new ZodMedicoValidator();