export class MedicoRepository {
  constructor() {
    this.medicos = [];
  }

  findMedicoById(medicoId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(this.medicos.find((medico) => medico.id === medicoId))
      })
    })
  }

  findDisponibilidadHorariaByMedicoId(medicoId) {
    return null;
  }

  saveDisponibilidadHoraria(medicoId, nuevaDisponibilidadHoraria) {
    return nuevaDisponibilidadHoraria;
  }

  deleteDisponibilidad(medicoId, disponibilidadId) {
    return null;
  }

  //Implemento el put
  updateDisponibilidadHoraria(idMedico, disponibilidadHoraria) {
    return null;
  }

  existeId(idMedico) {
    return this.medicos.some((medico) => medico.tieneId(idMedico));
  }
}
