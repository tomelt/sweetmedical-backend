import ObraSocialRepository from '../repositories/obraSocial.repository.js';

export default class ObraSocialService {
    constructor({ obraSocialRepository = new ObraSocialRepository() } = {}) {
        this.obraSocialRepository = obraSocialRepository;
    }

    findAll() {
        return this.obraSocialRepository.findAll();
    }

    addPlan(obraSocialId, planId) {
        return this.obraSocialRepository.addPlan(obraSocialId, planId);
    }
}
