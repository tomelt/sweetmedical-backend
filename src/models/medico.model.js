import { convertirAMinutos } from "../utils/utils.js";
import {
  DisponibilidadAlreadyExistsError,
  InvalidDisponibilidadError,
} from "../errors/medico.errors.js";
import DisponibilidadHoraria from "./disponibilidadHoraria.model.js";

export default class Medico {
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

  toDto() {
    return {
      id: this.id,
      usuario: this.usuario,
      matricula: this.matricula,
      nombre: this.nombre,
      //DTOS?
      especialidades: this.especialidades.map((e) => e.toDto()),
      practicas: this.practicas.map((p) => p.toDto()),
      sedes: this.sedes,
      disponibilidades: this.disponibilidades.map((d) => d.toDto()),
    };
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

  tieneDisponibilidad(id) {
    return this.disponibilidades.some(
      (disponibilidad) => disponibilidad.id === id,
    );
  }
  
  actualizarDisponibilidad(idDisponibilidad, disponibilidadActualizado) {
    const disponibilidad = this.encontrarDisponibilidad(idDisponibilidad);
    if (!disponibilidad) throw new InvalidDisponibilidadError(idDisponibilidad);

    const disponibilidadNueva = new DisponibilidadHoraria(
      disponibilidadActualizado.diaSemana ?? disponibilidad.diaSemana,
      disponibilidadActualizado.horaDesde ?? disponibilidad.horaDesde,
      disponibilidadActualizado.horaHasta ?? disponibilidad.horaHasta,
      disponibilidadActualizado.sedeId ?? disponibilidad.sedeId,
    );

    this.validarHorarios(disponibilidadNueva, idDisponibilidad);

    disponibilidad.actualizar(disponibilidadNueva);
  }

  eliminarDisponibilidad(idDisponibilidad) {
    const disponibilidad = this.encontrarDisponibilidad(idDisponibilidad);
    if (!disponibilidad) throw new InvalidDisponibilidadError(idDisponibilidad);
    const index = this.disponibilidades.indexOf(disponibilidad);
    this.disponibilidades.splice(index, 1);
  }

  encontrarDisponibilidad(idDisponibilidad) {
    return this.disponibilidades.find(
      (disponibilidad) => disponibilidad.id === idDisponibilidad,
    );
  }

  validarHorarios(nuevaDisponibilidad, disponibilidadId) {
    const noDisponible = this.disponibilidades
      .filter((d) => d.diaSemana === nuevaDisponibilidad.diaSemana)
      .some((d) => this.solapanHorario(d, nuevaDisponibilidad) && disponibilidadId !== d.id);

    if (noDisponible) throw new DisponibilidadAlreadyExistsError();
  }

  practicaPorId(practicaId) {
    return this.practicas.find(practica => practicaId === practica.practica.toString());
  }

  practicasQueOfrece() {
    return this.practicas;
  }

  mismoMedico(medico) {
    return this.id === medico.id;
  }

  getId() {
    return this.id;
  }

  getPractica(practicaId) {
    return this.practicas.find(p => p.practica.toString() === practicaId && !p.eliminado);
  }
}

