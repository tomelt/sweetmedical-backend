import convertirAMinutos from "../utils/utils.js";
import {
  DisponibilidadAlreadyExistsError,
  InvalidDisponibilidadError,
} from "../errors/MedicoErrores.js";
import { DisponibilidadHoraria } from "./DisponibilidadHoraria.js";

export class Medico {
  constructor(id, usuario, matricula, nombre, especialidades) {
    this.id = id;
    this.usuario = usuario;
    this.matricula = matricula;
    this.nombre = nombre;
    this.especialidades = especialidades;
    this.practicas = [];
    this.sedes = [];
    this.disponibilidades = [];
  }

  agregarDisponibilidad(nuevaDisponibilidad) {
    const noDisponible = this.disponibilidades
      .filter((d) => d.diaSemana === nuevaDisponibilidad.diaSemana)
      .some((d) => this.solapanHorario(d, nuevaDisponibilidad));

    if (noDisponible) throw new DisponibilidadAlreadyExistsError();

    this.disponibilidades.push(nuevaDisponibilidad);
  }

  solapanHorario(dispEx, dispNu) {
    const inicioEx = convertirAMinutos(dispEx.horaDesde);
    const finEx = convertirAMinutos(dispEx.horaHasta);
    const inicioNu = convertirAMinutos(dispNu.horaDesde);
    const finNu = convertirAMinutos(dispNu.horaHasta);

    return inicioEx < finNu && finEx > inicioNu;
  }

  cambiarHorario(idDisponibilidad, horaDesde, horaHasta) {
    const disponibilidad = this.encontrarDisponibilidad(idDisponibilidad);
    console.log(disponibilidad);
    console.log(horaDesde);
    console.log(horaHasta);
    disponibilidad.actulizarHorario(horaDesde, horaHasta);
  }

  encontrarDisponibilidad(idDisponibilidad) {
    return this.disponibilidades.find(
      (disponibilidad) => disponibilidad.id == idDisponibilidad,
    );
  }

  tieneId(idMedico) {
    return this.id === idMedico;
  }

  eliminarDisponibilidad(disponibilidadId) {
    const indexDisponibilidad =
      this.encontrarIndexDisponibilidad(disponibilidadId);
    this.disponibilidades.splice(indexDisponibilidad, 1);
  }

  encontrarIndexDisponibilidad(disponibilidadId) {
    return this.disponibilidades.findIndex(
      (disponibilidad) => disponibilidad.id === disponibilidadId,
    );
  }
}
