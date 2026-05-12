import TurnoRepository from "../repositories/turno.repository.js";
import Turno from "../models/turno.model.js";
import Agenda from "../models/agenda.model.js";
import PrestacionService from "../services/practica.service.js";
import EstadoTurno from "../models/estadoTurno.model.js";
import {
  TurnoNotFound,
  FechaPasadaError,
  SedeInvalidaError,
  PracticaNoOfrecidaError,
  TurnoNoDisponibleError,
} from "../errors/turno.errors.js";
import { MedicoService } from "./medico.service.js";
import PacienteService from "./paciente.service.js";

export default class TurnoService {
  constructor({
    turnoRepository = new TurnoRepository(),
    medicoService = new MedicoService(),
    pacienteService = new PacienteService(),
    practicaService = new PrestacionService(),
    agenda = new Agenda(),
  } = {}) {
    this.turnoRepository = turnoRepository;
    this.medicoService = medicoService;
    this.pacienteService = pacienteService;
    this.practicaService = practicaService;
    this.agenda = agenda;
  }

  getTurnosDisponibles({ medicoId, practicaId, sedeId, fechaDesde, fechaHasta }) {
    const {fechaDesde: desde, fechaHasta: hasta} = this._resolverFechas(fechaDesde, fechaHasta);

    return this._resolverMedicosYPracticas(medicoId, practicaId)
        .then(medicosYPracticas => {
          console.log('=== DEBUG ===');
          console.log('medicoId pedido:', medicoId);
          console.log('practicaId pedido:', practicaId);
          console.log('medicosYPracticas resueltos:', medicosYPracticas.length);
          let turnosPosibles = medicosYPracticas.flatMap(({medico, practica}) =>
              this.agenda.generarTurnos(practica, medico, desde, hasta)
          );

          if(sedeId) {
            turnosPosibles = turnosPosibles.filter(turno => turno.esEnSede(sedeId));
          }

          return this._filtrarNoDisponibles(turnosPosibles);
        });
  }

  // Si un medico viene con una practica puntual que NO tiene entonces se devuelve una lista vacia.
  _resolverMedicosYPracticas(medicoId, practicaId) {
    const medicosPromise = medicoId ? this.medicoService.getById(medicoId).then(medico => [medico]) : this.medicoService.getAll();

    return medicosPromise.then(medicos => {
      return this._combinarMedicosPracticas(medicos, practicaId);
    });
  }

  _combinarMedicosPracticas(medicos, practicaId) {
    //flatMap me permite eliminar medicos que no tengan esa practica, si es que se dá el caso en que se piden todos.
    return medicos.flatMap(medico => {
      if(practicaId) {
        const practica = medico.practicaPorId(practicaId);
        return practica ? [{medico, practica}] : [];
      }
      return medico.practicasQueOfrece().map(practica => ({medico, practica}));
    });
  }

  _resolverFechas(desde, hasta) {
    const fechaDesde = desde ?? new Date();
    const fechaHasta = hasta ?? this._sumarDias(fechaDesde, 7);
    return {fechaDesde, fechaHasta};
  }

  getById(id) {
    const idNumerico = Number(id);
    return this.turnoRepository.findById(idNumerico);
  }

  actualizarEstado(id, nuevoEstado, motivo) {
    return this.turnoRepository.findById(id).then((turno) => {
      if (!turno) throw new TurnoNotFound(id);

      // El Turno valida internamente la transición (cancelación tardía, etc.)
      turno.actualizarEstado(
        nuevoEstado,
        turno.paciente,
        motivo ?? "Actualización de estado",
      );

      return this.turnoRepository.save(turno);
    });
  }

  reservarTurno({ medicoId, pacienteId, fechaHora, sedeId, practicaId }) {
    if (fechaHora <= new Date()) throw new FechaPasadaError();

    const medico = this.medicoService.getById(medicoId);
    const paciente = this.pacienteService.getById(pacienteId);

    const practica = this.practicaService.getById(practicaId);

    const sede = medico.sedes.find((s) => s.id === sedeId);
    if (!sede) throw new SedeInvalidaError(sedeId);

    if (!medico.atiendePractica(practica)) throw new PracticaNoOfrecidaError();

    const costo = practica.getCosto(); // TODO estaria bueno que se calculase en base al plan paciente.plan.calcularCosto(practica);

    const turnoAReservar = new Turno(
      null,
      medico,
      paciente,
      fechaHora,
      sede,
      practica,
    );

    if (this._turnoYaReservado(turnoAReservar))
      throw new TurnoNoDisponibleError();

    turnoAReservar.setCosto(costo);
    turnoAReservar.actualizarEstado(
      EstadoTurno.RESERVADO,
      paciente,
      "Reserva de turno",
    ); // TODO estaria bueno recibir el motivo

    return this.turnoRepository.save(turnoAReservar);
  }

  _sumarDias(fecha, cantidadDias) {
    const nuevaFecha = new Date(fecha);
    nuevaFecha.setDate(fecha.getDate() + cantidadDias);

    return nuevaFecha;
  }

  _filtrarNoDisponibles(turnosPosibles) {
    return Promise.all(turnosPosibles.map(turno => this._turnoYaReservado(turno)))
        .then(ocupaciones => turnosPosibles.filter((turno, i) => !ocupaciones[i]));
  }

  _turnoYaReservado(turno) {
    return this.turnoRepository.findByActivoAndSolapadoCon(turno)
        .then(turnos => turnos.length > 0);
  }
}