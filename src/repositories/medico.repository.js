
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

  //DISPONIBILIDAD ---------------------------------------------------------
  update(medico) {
    return this.medicoModel.findByIdAndUpdate(medico.id, medico, { returnDocument: 'after' }).populate("disponibilidades.sede");
  }

  findAllDisponibilidades(idMedico) {
    return this.findMedicoById(idMedico).populate("disponibilidades.sede");
  }

  //SERVICIOS ---------------------------------------------------------------
  findMedicoById(medicoId) {
    return this.medicoModel.findById(medicoId);
  }

  addEspecialidad(medicoId, especialidad) {
    return this.medicoModel.findByIdAndUpdate(
      medicoId,
      {
        $addToSet: {
          especialidades: {
            _id: especialidad._id,
            nombre: especialidad.nombre
          }
        }
      },
      { new: true }
    )
  }

  deleteEspecialidad(medicoId, especialidadId) {
    return this.medicoModel.findOneAndUpdate(
      {
        _id: medicoId,
        "especialidades._id": especialidadId
      },
      {
        $set: {
          "especialidades.$.eliminado": true
        }
      },
      { new: true }
    );

  }

  addPractica(medicoId, practicaBd) {
    return this.medicoModel.findByIdAndUpdate(
      medicoId,
      {
        $addToSet: {
          practicas: practicaBd
        }
      },
      { new: true }
    )
  }

  updatePractica(medicoId, practicaId, nuevaPractica) {
    const set = {};

    if (nuevaPractica.duracionTurnoEnMins !== undefined) {
      set["practicas.$.duracionTurnoEnMins"] =
        nuevaPractica.duracionTurnoEnMins;
    }

    if (nuevaPractica.costo !== undefined) {
      set["practicas.$.costo"] = nuevaPractica.costo;
    }

    if (nuevaPractica.codigo !== undefined) {
      set["practicas.$.codigo"] = nuevaPractica.codigo;
    }

    return this.medicoModel.findOneAndUpdate(
      {
        _id: medicoId,
        "practicas._id": practicaId
      },
      {
        $set: set
      },
      { new: true }
    );
  }

  deletePractica(medicoId, practicaId) {
    return this.medicoModel.findOneAndUpdate(
      {
        _id: medicoId,
        "practicas._id": practicaId
      },
      {
        $set: {
          "practicas.$.eliminado": true
        }
      },
      { new: true }
    );
  }
}

