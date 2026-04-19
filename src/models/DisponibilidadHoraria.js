import convertirAMinutos from "../utils/disponibilidadesUtils";

export class DisponibilidadHoraria {
  constructor(diaSemana, horaDesde, horaHasta) {
    this.diaSemana = diaSemana;
    this.horaDesde = horaDesde;
    this.horaHasta = horaHasta;

    this.validarHorario();
  }

  validarHorario() {
    const minutosValidos = 23 * 60 + 59;
    const desde = convertirAMinutos(this.horaDesde);
    const hasta = convertirAMinutos(this.horaHasta);

    if (desde >= hasta) throw new Error("Horario inválido");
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
}
