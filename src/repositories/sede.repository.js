import { SedeModel } from "../schemas/bdSchemas/sede.schema.js";

export default class SedeRepository{

    constructor(){
        this.sedeModel = SedeModel;
    }

    create(sede) {
        return this.sedeModel.create(sede);
    }

    delete(sedeId) {
        return this.sedeModel.findByIdAndDelete(sedeId);
    }

    findById(sedeId) {
        return this.sedeModel.findById(sedeId);
    }

    findAll(){
        return this.sedeModel.find()
    }
}