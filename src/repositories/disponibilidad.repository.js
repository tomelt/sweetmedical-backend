import { DisponibilidadModel }  from "../schemas/bdSchemas/disponibilidad.schema.js";

export default class DisponibilidadRepository {
    constructor() {
        this.disponibilidadModel = DisponibilidadModel;
    }

    async save(disponibilidad) {
        return await this.disponibilidadModel.create(disponibilidad);
    }

    async findByMedicoId(medicoId) {
        return await this.disponibilidadModel.find({ medico: medicoId });
    }

    async delete(id) {
        await this.disponibilidadModel.findByIdAndDelete(id);
    }

    async findById(id) {
        return await this.disponibilidadModel.findById(id);
    }

    async update(id, disponibilidad) {
        return await this.disponibilidadModel.findByIdAndUpdate(id, disponibilidad, { returnDocument: 'after' });
    }
}