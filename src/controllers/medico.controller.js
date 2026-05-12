import validateZod from "../esquemas/validateZod.js";
import { MedicoService } from "../services/medico.service.js";

import zodValidator from "../validators/zod.validator.js";

export default class MedicoController {
    constructor(medicoService) {
        this.medicoService = medicoService;
    }

    create(req, res, next) {
        const data = zodValidator.validarMedico(req.body);
        return this.medicoService
            .create(data)
            .then((medico) => res.status(201).json(medico))
            .catch(next);
    }

    delete(req, res, next) {
        return this.medicoService
            .delete(req.params.id)
            .then(() => res.status(204).send())
            .catch(next);
    }
}