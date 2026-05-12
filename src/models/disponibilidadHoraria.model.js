import { convertirAMinutos } from "../utils/utils.js";
import { InvalidTimeError } from "../errors/medico.errores.js";

export class DisponibilidadHoraria {
  constructor(diaSemana, horaDesde, horaHasta, sede, id) {
    this.diaSemana = diaSemana;
    this.horaDesde = horaDesde;
    this.horaHasta = horaHasta;
    this.sede = sede;
    this.id = id;

    this.validarHorario(this.horaDesde, this.horaHasta);
  }

  validarHorario(horaDesde, horaHasta) {
    const desde = convertirAMinutos(horaDesde);
    const hasta = convertirAMinutos(horaHasta);

    if (desde >= hasta) throw new InvalidTimeError();
  }

  actualizar({ diaSemana, horaDesde, horaHasta, sede }) {
    this.validarHorario(horaDesde, horaHasta);
    this.horaDesde = horaDesde;
    this.horaHasta = horaHasta;
    this.diaSemana = diaSemana;
    this.sede = sede;
  }

  getDiaSemana() {
    return this.diaSemana;
  }
}
