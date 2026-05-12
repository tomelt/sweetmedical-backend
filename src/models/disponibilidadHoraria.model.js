import { convertirAMinutos } from "../utils/utils.js";
import { InvalidTimeError } from "../errors/medico.errores.js";

export default class DisponibilidadHoraria {
  
  constructor(diaSemana, horaDesde, horaHasta, sede) {
    this.diaSemana = diaSemana;
    this.horaDesde = horaDesde;
    this.horaHasta = horaHasta;
    this.sede = sede;

    this.validarHorario(this.horaDesde, this.horaHasta);
  }

  toDto(){
    return {
      id: this._id,
      diaSemana: this.diaSemana,
      horaDesde: this.horaDesde,
      horaHasta: this.horaHasta,
      sede: this.sede.toDto()
    };
  }

  validarHorario(horaDesde, horaHasta) {
    const desde = convertirAMinutos(horaDesde);
    const hasta = convertirAMinutos(horaHasta);

    if (desde >= hasta) throw new InvalidTimeError();
  }

  actualizar({ diaSemana, horaDesde, horaHasta, sede }) {
    if (diaSemana !== undefined) this.diaSemana = diaSemana;
    if (horaDesde !== undefined) this.horaDesde = horaDesde;
    if (horaHasta !== undefined) this.horaHasta = horaHasta;
    if (sede !== undefined) this.sede = sede;

    this.validarHorario(this.horaDesde, this.horaHasta);
  }

  getDiaSemana() {
    return this.diaSemana;
  }
}
