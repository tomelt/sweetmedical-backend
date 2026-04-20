import convertirAMinutos from "../utils/utils.js";
import { InvalidTimeError } from "../errors/MedicoErrores.js";

export class DisponibilidadHoraria {
  constructor(diaSemana, horaDesde, horaHasta, id) {
    this.diaSemana = diaSemana;
    this.horaDesde = horaDesde;
    this.horaHasta = horaHasta;
    this.id = id;

    this.validarHorario();
  }

  validarHorario() {
    const desde = convertirAMinutos(this.horaDesde);
    const hasta = convertirAMinutos(this.horaHasta);

    if (desde >= hasta) throw new InvalidTimeError();
  }

  modificarHorario(nuevoHorarioDesde, nuevoHorarioHasta) {
    this.setHoraDesde(nuevoHorarioDesde);
    this.setHoraHasta(nuevoHorarioHasta);
  }

  setHoraDesde(nuevoHorarioDesde) {
    this.horaDesde = nuevoHorarioDesde;
  }

  setHoraHasta(nuevoHorarioHasta) {
    this.horaHasta = nuevoHorarioHasta;
  }

  setIdDisponibilidad(nuevoId) {
    this.idDisponibilidad = nuevoId;
  }
}
