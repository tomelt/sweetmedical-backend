export class MedicoRepository {
  constructor() {
    this.medicos = [];
  }

  findMedicoById(medicoId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(this.medicos.find((medico) => medico.id === medicoId));
      });
    });
  }

  existeDisponibilidad(disponibilidadHoraria) {
    return this.medicos.some((medico) =>
      medico.tienelaDisponibilidad(disponibilidadHoraria),
    );
  }

  deleteDisponibilidad(medicoId, disponibilidadId) {
    return null;
  }

  existeId(idMedico) {
    return this.medicos.some((medico) => medico.tieneId(idMedico));
  }
}
