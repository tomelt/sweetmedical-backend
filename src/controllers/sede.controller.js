import ZodSedeValidator from '../validators/sede.validator.js';
import SedeService from '../services/sede.service.js';

export default class SedeController {
    constructor({sedeService = new SedeService()} = {}) {
        this.sedeService = sedeService;
    }

    //Post
    create(req, res, next) {
        return ZodSedeValidator.validarSede(req.body)
            .then(data => this.sedeService.create(data))
            .then((sede) => res.status(201).json(sede.toDto()))
            .catch(next);
    }

    //Delete
    delete(req, res, next) {
        return this.sedeService
            .delete(req.params.id)
            .then(() => res.status(204).send())
            .catch(next);
    }

    //Get
    get(req, res, next) {
        return this.sedeService
            .findAll()
            .then((sedes) => res.status(200).json(sedes.map(s => s.toDto())))
            .catch(next);
    }
}