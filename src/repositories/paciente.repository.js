import { PacienteModel } from "../schemas/paciente.schema.js";

export class PacienteRepository{

    constructor(){
        this.model = PacienteModel;
    }

    findAll() {
        return this.model
            .find();
    }

    findById(id) {
        return this.model
            .findById(id)
            .populate("Plan")
            .populate("ObraSocial");
    }

    findByDni(dni) {
        return this.model
            .findOne({ dni });
    }

    create(data) {
        return this.model.create(data);
    }

    update(id, data) {
        return this.model.findByIdAndUpdate(
            id,
            data,
            {
                new: true,
                runValidators: true
            }
        );
    }

    delete(id) {
        return this.model.findByIdAndDelete(id);
    }


}