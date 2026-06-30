import ObraSocialService from '../services/obraSocial.service.js';

export default class ObraSocialController {
    constructor({ obraSocialService = new ObraSocialService() } = {}) {
        this.obraSocialService = obraSocialService;
    }

    getObrasSociales(req, res, next) {
        return this.obraSocialService.findAll()
            .then(obrasSociales => res.status(200).json(obrasSociales.map(os => os.toResumenObraSocial())))
            .catch(next);
    }
}
