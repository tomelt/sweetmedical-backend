import { sedeSchema } from "../schemas/zodSchemas/sede.schema.js";
import { InvalidSedeError} from "../errors/medico.errors.js";


export class ZodSedeValidator {
    constructor() {}

    validarSede(unaSede){
        return sedeSchema.parseAsync(unaSede)
        .catch(() => {
            throw new InvalidSedeError(unaSede);
        })
    }
}

export default new ZodSedeValidator();