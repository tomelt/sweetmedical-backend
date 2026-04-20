import convertirAMinutos from "../utils/utils.js";
import { InvalidTimeError } from "../errors/MedicoErrores.js";

export class DisponibilidadHoraria {
  constructor(diaSemana, horaDesde, horaHasta, id) {
    this.diaSemana = diaSemana;
    this.horaDesde = horaDesde;
    this.horaHasta = horaHasta;
    this.id = id;

    this.validarHorario(this.horaDesde, this.horaHasta);
  }

  validarHorario(horaDesde, horaHasta) {
    const desde = convertirAMinutos(horaDesde);
    const hasta = convertirAMinutos(horaHasta);

    if (desde >= hasta) throw new InvalidTimeError();
  }

  actulizarHorario(horaDesde, horaHasta) {
    this.validarHorario(horaDesde, horaHasta);

    this.setHoraDesde(horaDesde);

    this.setHoraHasta(horaHasta);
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
