import  Medico from "../models/medico.model.js";
import { DisponibilidadHoraria } from "../models/disponibilidadHoraria.model.js";
import Sede from "../models/sede.model.js";


export class MedicoRepository {
  constructor() {
    const medico = new Medico("1", "usuario1", "MP1234", "Dr. Pérez", []);
    this.medicos = [medico];
    this.nextIdDisponibilidad = 1;
  }

  findMedicoById(medicoId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(this.medicos.find((medico) => medico.id === medicoId));
      });
    });
  }

  findAll() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(this.medicos);
      })
    })
  }

  saveDisponibilidad(medico, dataDisponibilidad){
    const { diaSemana, horaDesde, horaHasta, sede } = dataDisponibilidad;
    const unaSede = new Sede(sede.id, sede.nombre, sede.direccion);

    const disponibilidad = new DisponibilidadHoraria(diaSemana, horaDesde, horaHasta, unaSede, this.nextIdDisponibilidad);
    medico.agregarDisponibilidad(disponibilidad);
    this.nextIdDisponibilidad++;

    return disponibilidad;
  }

  existeDisponibilidad(idDisponibilidad) {
    return this.medicos.some((medico) =>
      medico.tieneDisponibilidad(idDisponibilidad),
    );
  }
}
