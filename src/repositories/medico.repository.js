import { MedicoModel } from "../schemas/bdSchemas/medico.schema.js";
import { DisponibilidadModel } from "../schemas/bdSchemas/disponibilidad.schema.js";

export default class MedicoRepository {
  constructor() {
    this.medicoModel = MedicoModel;
    this.disponibilidadModel = DisponibilidadModel;
  }

  //MEDICO --------------------------------------------------------------
  create(medico) {
    return this.medicoModel.create(medico)
      .then((medico) => {
        return (medico)
      });
  }

  delete(medicoId) {
    return this.medicoModel.findByIdAndUpdate(medicoId, { eliminado: true })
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

  createDisponibilidad(disponibilidad){
    return this.disponibilidadModel.create(disponibilidad).then(disponibilidad => {
      return disponibilidad;
    })
  }

  
}

