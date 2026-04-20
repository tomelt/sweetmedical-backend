import { Medico } from "../models/Medico.js";
import { DisponibilidadHoraria } from "../models/DisponibilidadHoraria.js";

export class MedicoRepository {
  constructor() {
    const medico = new Medico("1", "usuario1", "MP1234", "Dr. Pérez", []);
    this.medicos = [medico];
  }

  findMedicoById(medicoId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(this.medicos.find((medico) => medico.id === medicoId));
      });
    });
  }

  existeDisponibilidad(medicoId, disponibilidadId) {
    return this.medicos
      .find((medico) => medico.tieneId(medicoId))
      .encontrarDisponibilidad(disponibilidadId);
  }

  deleteDisponibilidad(medicoId, disponibilidadId) {
    return null;
  }
}
