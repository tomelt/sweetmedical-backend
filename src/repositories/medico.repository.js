import { MedicoModel } from "../schemas/bdschemas/medico.schema.js"

import { MedicoModel } from "../schemas/bdSchemas/medico.schema.js";

export default class MedicoRepository {
  constructor() {
    this.medicoModel = MedicoModel;
  }
  //MEDICO --------------------------------------------------------------
  create(medico) {
    return this.medicoModel.create(medico)
      .then((medico) => {
        return this.toMedicoDto(medico)
      });
  }

  delete(medicoId) {
    return this.medicoModel.findByIdAndUpdate(medicoId, { eliminado: true })
  }

  toMedicoDto(medico) {
    return {
      _id: medico._id,
      nombre: medico.nombre,
      matricula: medico.matricula,
      disponibilidades: medico.disponibilidades,
      especialidades: medico.especialidades,
      practicas: medico.practicas
    }
  }

  findMedicoById(id) {
    return this.medicoModel.findById(id);
  }

  update(medico) {
    return this.medicoModel.findByIdAndUpdate(medico.id, medico, { returnDocument: 'after' }).populate("disponibilidades.sede");
  }

  findByMatricula(matricula) {
    return this.medicoModel.findOne({ matricula });
  }

  create(medico) {
    return this.medicoModel.create(medico);
  }

  delete(id) {
    return this.medicoModel.findByIdAndDelete(id);
  }

  findAllDisponibilidades(idMedico){
    return this.findMedicoById(idMedico).populate("disponibilidades.sede");
  }

  
}

