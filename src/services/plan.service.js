import PlanRepository from '../repositories/plan.repository.js';
import ObraSocialService from './obraSocial.service.js';
import { PlanNotFound, PlanDuplicadoError } from '../errors/plan.errors.js';

export default class PlanService {
    constructor({ planRepository = new PlanRepository(), obraSocialService = new ObraSocialService() } = {}) {
        this.planRepository = planRepository;
        this.obraSocialService = obraSocialService;
    }

    findAll() {
        return this.planRepository.findAll();
    }

    findById(id) {
        return this.planRepository.findById(id)
            .then(plan => {
                if (!plan) throw new PlanNotFound(id);
                return plan;
            });
    }

    create(data) {
        return this.planRepository.findByNombreAndObraSocial(data.nombre, data.obraSocial)
            .then(existente => {
                if (existente) throw new PlanDuplicadoError(data.nombre);
                return this.planRepository.create(data);
            })
            .then(plan => this.obraSocialService.addPlan(data.obraSocial, plan._id)
                .then(() => plan)
            );
    }

    delete(id) {
        return this.findById(id)
            .then(() => this.planRepository.delete(id));
    }
}
