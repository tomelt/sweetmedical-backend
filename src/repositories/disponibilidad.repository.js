import { DisponibilidadHoraria } from "../models/disponibilidadHoraria.model.js";
import Sede from "../models/sede.model.js";

export class DisponibilidadRepository {
  constructor() {
    this.nextIdDisponibilidad = 1;
  }

  saveDisponibilidad(medico, dataDisponibilidad){
    const { diaSemana, horaDesde, horaHasta, sede } = dataDisponibilidad;
    const unaSede = new Sede(sede.id, sede.nombre, sede.direccion);

    const disponibilidad = new DisponibilidadHoraria(diaSemana, horaDesde, horaHasta, unaSede, this.nextIdDisponibilidad);
    medico.agregarDisponibilidad(disponibilidad);
    this.nextIdDisponibilidad++;

    return disponibilidad;
  }
}