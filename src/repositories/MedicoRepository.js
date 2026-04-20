import { Medico } from "../models/Medico.js";
import { DisponibilidadHoraria } from "../models/DisponibilidadHoraria.js";

export class MedicoRepository {
  constructor() {
    const medico = new Medico("1", "usuario1", "MP1234", "Dr. Pérez", []);
    medico.agregarDisponibilidad(
      new DisponibilidadHoraria("LUNES", "08:00", "12:00"),
    );
    this.medicos = [medico];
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
