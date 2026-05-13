import { SedeModel } from "../schemas/bdSchemas/sede.schema.js";

export default class SedeRepository {
    constructor() {
        this.sedeModel = SedeModel;
    }

    create(sede) {
        return this.sedeModel.create(sede)
            .then((s) => {
                return this.toDto(s)
            });
    }

    delete(sedeId) {
        return this.sedeModel.findByIdAndDelete(sedeId);
    }

    findById(sedeId) {
        return this.sedeModel.findById(sedeId);
    }

    toDto(sede) {
        return {
            id: sede._id,
            nombre: sede.nombre,
            direccion: sede.direccion
        };
    }
}