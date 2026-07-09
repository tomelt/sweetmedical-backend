import { ObraSocialModel } from '../schemas/bdSchemas/obraSocial.schema.js';
import { PlanModel } from '../schemas/bdSchemas/plan.schema.js';

export default class ObraSocialRepository {
    constructor() {
        this.obraSocialModel = ObraSocialModel;
    }

    create(obraSocial) {
        return this.obraSocialModel.create(obraSocial);
    }

    findAll() {
        return this.obraSocialModel.find().populate('planes');
    }

    findById(id) {
        return this.obraSocialModel.findById(id).populate('planes');
    }

    addPlan(obraSocialId, planId) {
        return this.obraSocialModel.findByIdAndUpdate(
            obraSocialId,
            { $push: { planes: planId } },
            { new: true }
        );
    }
}
