import { obraSocialSchema } from '../schemas/zodSchemas/obraSocial.schema.js';

export default class ObraSocialValidator {
    validarObraSocial(data) {
        const result = obraSocialSchema.safeParse(data);
        if (!result.success) {
            throw new ValidationError("Datos de obra social inválidos", result.error.issues);
        }
        return Promise.resolve(result.data);
    }
}