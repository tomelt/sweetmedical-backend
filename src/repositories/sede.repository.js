import { SedeModel } from "../schemas/bdSchemas/sede.schema.js";

export default class SedeRepository {
    constructor() {
        this.sedeModel = SedeModel;
    }

    async create(sede) {
        return await this.sedeModel.create(sede);
    }

    async delete(sedeId) {
        await this.sedeModel.findByIdAndDelete(sedeId);
    }
}