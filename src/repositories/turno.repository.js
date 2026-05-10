import Paciente from "../models/paciente.model.js";
import Turno from "../models/turno.model.js";
import EstadoTurno from "../models/estadoTurno.model.js";
import Sede from "../models/sede.model.js";
import Practica from "../models/practica.model.js";
import { TurnoNotFound } from "../errors/turno.errors.js";
import Medico from "../models/medico.model.js";

export default class TurnoRepository {
  constructor(turnosIniciales = []) {
    this.turnos = [...turnosIniciales];
    this.nextId = turnosIniciales.length > 0
        ? Math.max(...turnosIniciales.map(t => t.id)) + 1
        : 1;
  }

  findById(id) {
    const turno = this.turnos.find((t) => t.id === id);
    if (!turno) return Promise.reject(new TurnoNotFound(id));
    return Promise.resolve(turno);
  }

  findByActivoAndMedicoAndFechaBetween(medico, fechaDesde, fechaHasta) {
    const turnos = this.turnos.filter(
      (t) =>
        t.atendidoPor(medico) &&
        t.estaEntre(fechaDesde, fechaHasta) &&
        (t.estadoTurno === EstadoTurno.CONFIRMADO ||
        t.estadoTurno === EstadoTurno.RESERVADO),
    );
    return Promise.resolve(turnos);
  }

  findByActivoAndSolapadoCon(turno) {
    const turnos = this.turnos.filter(reservado => {
      return reservado.activo() && turno.solapadoCon(reservado);
    });
    return Promise.resolve(turnos);
  }

  save(turno) {
    if (turno.getId() != null) {
      const index = this.turnos.findIndex((t) => t.id === turno.getId());
      if (index === -1) return Promise.reject(new TurnoNotFound(turno.getId()));

      this.turnos[index] = turno;
      return Promise.resolve(turno);
    }

    const turnoNuevo = new Turno(
      this.nextId,
      turno.getMedico(),
      turno.getPaciente(),
      turno.getFecha(),
      turno.getSede(),
      turno.getPractica(),
      turno.estadoTurno,
      turno.historialEstados,
      turno.getCosto(),
    );
    this.turnos.push(turnoNuevo);
    this.nextId++;
    return Promise.resolve(turnoNuevo);
  }
}
