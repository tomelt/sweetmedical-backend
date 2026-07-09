import PlanService from '../services/plan.service.js';
import PlanValidator from '../validators/plan.validator.js';

export default class PlanController {
    constructor({ planService = new PlanService() } = {}) {
        this.planService = planService;
        this.planValidator = new PlanValidator();
    }

    getPlanes(req, res, next) {
        return this.planService.findAll()
            .then(planes => res.status(200).json(planes.map(p => p.toResumenPlan())))
            .catch(next);
    }

    getPlanById(req, res, next) {
        return this.planService.findById(req.params.id)
            .then(plan => res.status(200).json(plan.toResumenPlan()))
            .catch(next);
    }

    createPlan(req, res, next) {
        return this.planValidator.validarPlan(req.body)
            .then(data => this.planService.create(data))
            .then(plan => res.status(201).json(plan.toResumenPlan()))
            .catch(next);
    }

    deletePlan(req, res, next) {
        return this.planService.delete(req.params.id)
            .then(() => res.status(204).send())
            .catch(next);
    }
}
