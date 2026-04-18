class medicoRepository {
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
}
