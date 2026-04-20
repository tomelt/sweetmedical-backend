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

  actualizarHorarios(horaDesde, horaHasta) {
    this.validarHorario(horaDesde, horaHasta);
    this.horaDesde = horaDesde;
    this.horaHasta = horaHasta;
  }
}
