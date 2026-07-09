import { PlanModel } from "../schemas/bdSchemas/plan.schema.js";
import { ObraSocialModel } from "../schemas/bdSchemas/obraSocial.schema.js";

export default class PlanRepository {
    constructor() {
        this.planModel = PlanModel;
    }

    findAll() {
        return this.planModel.find().populate('obraSocial');
    }

    findById(id) {
        return this.planModel.findById(id).populate('obraSocial');
    }

    findByNombreAndObraSocial(nombre, obraSocialId) {
        return this.planModel.findOne({ nombre, obraSocial: obraSocialId });
    }

    create(data) {
        return this.planModel.create(data)
            .then(plan => plan.populate('obraSocial'));
    }

    delete(id) {
        return this.planModel.findByIdAndDelete(id);
    }
}
