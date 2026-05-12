import { DisponibilidadModel } from "../schemas/bdSchemas/disponibilidad.schema.js";

export default class DisponibilidadRepository {
    constructor() {
        this.disponibilidadModel = DisponibilidadModel;
    }

    save(disponibilidad) {
        return this.disponibilidadModel.create(disponibilidad);
    }

    findByMedicoId(medicoId) {
        return this.disponibilidadModel.find({ medico: medicoId });
    }

    delete(id) {
        return this.disponibilidadModel.findByIdAndDelete(id);
    }

    findById(id) {
        return this.disponibilidadModel.findById(id);
    }

    update(id, disponibilidad) {
        return this.disponibilidadModel.findByIdAndUpdate(id, disponibilidad, { returnDocument: 'after' });
    }
}