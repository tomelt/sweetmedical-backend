import ObraSocialRepository from '../repositories/obraSocial.repository.js';
import ObraSocial from '../models/obraSocial.model.js';

export default class ObraSocialService {
    constructor({ obraSocialRepository = new ObraSocialRepository() } = {}) {
        this.obraSocialRepository = obraSocialRepository;
    }

    create(data) {
        const nuevaObraSocial = new ObraSocial(null, data.nombre, data.planes || []);
        return this.obraSocialRepository.create(nuevaObraSocial);
    }

    findAll() {
        return this.obraSocialRepository.findAll();
    }

    addPlan(obraSocialId, planId) {
        return this.obraSocialRepository.addPlan(obraSocialId, planId);
    }
}
