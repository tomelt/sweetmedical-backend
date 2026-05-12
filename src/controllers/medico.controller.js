import MedicoService from "../services/medico.service.js"
import medicoValidator from "../validators/medico.validator.js";
export default class MedicoController {
    constructor({medicoService = new MedicoService()} = {}) {
        this.medicoService = medicoService;
    }
    //Post
    create(req, res, next) {
        const data = zodValidator.validarMedico(req.body);
        return this.medicoService
            .create(data)
            .then((medico) => res.status(201).json(medico))
            .catch(next);
    }

    //Pelete
    delete(req, res, next) {
        return this.medicoService
            .delete(req.params.id)
            .then(() => res.status(204).send())
            .catch(next);
    }
}