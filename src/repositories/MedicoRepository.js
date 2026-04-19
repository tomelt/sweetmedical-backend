export class medicoRepository {
  constructor() {
    this.medicos = [];
  }

  findById(medicoId) {
    return this.medicos.find((medico) => medico.id === medicoId);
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
    medicos[idMedico].cambiarHorario(disponibilidadHoraria);
    return disponibilidadHoraria;
  }

  existeId(idMedico) {
    return this.medicos.some((medico) => medico.tieneId(idMedico));
  }
}
