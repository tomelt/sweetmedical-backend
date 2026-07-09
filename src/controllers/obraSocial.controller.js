import ObraSocialService from '../services/obraSocial.service.js';
import ObraSocialValidator from '../validators/obraSocial.validator.js';

export default class ObraSocialController {
    constructor({ obraSocialService = new ObraSocialService() } = {}) {
        this.obraSocialService = obraSocialService;
        this.obraSocialValidator = new ObraSocialValidator();
    }

    createObraSocial(req, res, next) {
        return this.obraSocialValidator.validarObraSocial(req.body)
            .then(data => this.obraSocialService.create(data))
            .then(obraSocial => res.status(201).json(obraSocial.toResumenObraSocial()))
            .catch(next);
    }

    getObrasSociales(req, res, next) {
        return this.obraSocialService.findAll()
            .then(obrasSociales => res.status(200).json(obrasSociales.map(os => os.toResumenObraSocial())))
            .catch(next);
    }
}
