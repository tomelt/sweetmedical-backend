import convertirAMinutos from "../utils/utils.js";
import { DisponibilidadAlreadyExistsError } from "../errors/MedicoErrores.js";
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

  agregarSede(nuevaSede) {
    this.sedes.push(nuevaSede);
  }

  agregarPractica(nuevaPractica) {
    this.sedes.push(nuevaPractica);
  }

  agregarEspecialidad(nuevaEspecialidad) {
    this.especialidades.push(this.nuevaEspecialidad);
  }

  //VICKY: NO TOCAR O ME VA A ROMPER TODO EL POST!!! -------------------------------------------
  agregarDisponibilidad(nuevaDisponibilidad) {
    const noDisponible = this.disponibilidades
      .filter((d) => d.diaSemana === nuevaDisponibilidad.diaSemana) //deberia hacerlo internamente la disponibilidad con un metodo?
      .some((d) => this.solapanHorario(d, nuevaDisponibilidad));

    if (noDisponible) throw new DisponibilidadAlreadyExistsError()

    this.disponibilidades.push(nuevaDisponibilidad);
  }

   solapanHorario(dispEx, dispNu) {
    const inicioEx = convertirAMinutos(dispEx.horaDesde);
    const finEx = convertirAMinutos(dispEx.horaHasta);
    const inicioNu = convertirAMinutos(dispNu.horaDesde);
    const finNu = convertirAMinutos(dispNu.horaHasta);

    return inicioEx < finNu && finEx > inicioNu;
  }
  //---------------------------------------------------------------------------------------------------
  
  cambiarHorario(disponibilidadHoraria) {
    this.trabajoEseDia(disponibilidadHoraria.diaSemana);
    const idDisponilidad = encontrarDisponibilidad(disponibilidadHoraria);
    this.disponibilidades[idDisponilidad].modificarHorario(
      disponibilidadHoraria.horaDesde,
      disponibilidadHoraria.horaHasta,
    );
  }

  encontrarDisponibilidad(disponibilidadHoraria) {
    const id = this.disponibilidades.findIndex(
      (disponibilidad) =>
        disponibilidad.diaSemana === disponibilidadHoraria.diaSemana,
    );
    return id;
  }

  trabajoEseDia(diaSemana) {
    return this.disponibilidades.some(
      (disponibilidad) => disponibilidad.diaSemana === diaSemana,
    );
  }

  tieneId(idMedico) {
    return this.id == idMedico;
  }
}
