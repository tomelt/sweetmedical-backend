import { PacienteModel } from '../schemas/bdSchemas/paciente.schema.js';

export class PacienteRepository{

    constructor(){
        this.model = PacienteModel;
    }

    findByUsuarioId(usuarioId) {
        return this.model.findOne({ usuario: usuarioId });
    }

    findAll() {
        return this.model
            .find();
    }

    findById(id) {
        return this.model
            .findById(id);
            //.populate("Plan")
            //.populate("ObraSocial");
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
        { $set: data },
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