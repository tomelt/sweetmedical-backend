import { Medico } from "../models/medico.model.js";
import { DisponibilidadHoraria } from "../models/disponibilidadHoraria.model.js";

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

  existeDisponibilidad(idDisponibilidad) {
    return this.medicos.some((medico) =>
      medico.tieneDisponibilidad(idDisponibilidad),
    );
  }
}
