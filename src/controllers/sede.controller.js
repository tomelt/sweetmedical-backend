import medicoValidator from '../validators/medico.validator.js';

export default class SedeController {
    constructor(sedeService) {
        this.sedeService = sedeService;
    }

    create(req, res, next) {
        const data = medicoValidator.validarSede(req.body);
        return this.sedeService
            .create(data)
            .then((sede) => res.status(201).json(sede))
            .catch(next);
    }

    delete(req, res, next) {
        return this.sedeService
            .delete(req.params.id)
            .then(() => res.status(204).send())
            .catch(next);
    }
}