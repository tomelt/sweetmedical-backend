import { obraSocialSchema } from '../schemas/zodSchemas/obraSocial.schema.js';
import { InvalidObraSocialError } from '../errors/obraSocial.errors.js';

export default class ObraSocialValidator {
    validarObraSocial(data) {
        return obraSocialSchema.parseAsync(data)
            .catch(() => { throw new InvalidObraSocialError(); });
    }
}