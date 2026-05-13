import TurnoRepository from "../repositories/turno.repository.js";
import Turno from "../models/turno.model.js";
import Agenda from "../models/agenda.model.js";
import EstadoTurno from "../models/estadoTurno.model.js";
import {
    TurnoNotFound,
    FechaPasadaError,
    SedeInvalidaError,
    PracticaNoOfrecidaError,
    TurnoNoDisponibleError,
    CancelacionTardiaError,
} from "../errors/turno.errors.js";
import {DatabaseError} from "../errors/mongoose.errors.js";
import PrestacionService from "../services/practica.service.js";
import MedicoRepository from "../repositories/medico.repository.js";
import {PacienteRepository} from "../repositories/paciente.repository.js";
import {UsuarioRepository} from "../repositories/usuario.repository.js";
import {UsuarioNotFound} from "../errors/usuario.errors.js";

export default class TurnoService {
    constructor({
                    turnoRepository = new TurnoRepository(),
                    medicoRepository = new MedicoRepository(),
                    pacienteRepository = new PacienteRepository(),
                    practicaService = new PrestacionService(),
                    agenda = new Agenda(),
                    usuarioRepository = new UsuarioRepository()
                } = {}) {
        this.turnoRepository = turnoRepository;
        this.medicoRepository = medicoRepository;
        this.pacienteRepository = pacienteRepository;
        this.practicaService = practicaService;
        this.agenda = agenda;
        this.usuarioRepository = usuarioRepository;
    }

    getById(idTurno) {
        return this.turnoRepository.findById(idTurno)
            .then(turno => {
                if (!turno) throw new TurnoNotFound(idTurno);
                return turno;
            })
    }

    getTurnosDisponibles({medicoId, practicaId, sedeId, fechaDesde, fechaHasta}) {
        const {fechaDesde: desde, fechaHasta: hasta} = this._resolverFechas(fechaDesde, fechaHasta);

        return this._resolverMedicosYPracticas(medicoId, practicaId)
            .then(medicosYPracticas => {
                let turnosPosibles = medicosYPracticas.flatMap(({medico, practica}) =>
                    this.agenda.generarTurnos(practica, medico, desde, hasta)
                );

                if (sedeId) {
                    turnosPosibles = turnosPosibles.filter(turno => turno.esEnSede(sedeId));
                }

                return this._filtrarNoDisponibles(turnosPosibles);
            });
    }

    findByFilter(filter) {
        return this.turnoRepository.findByFilter(filter)
            .catch(error => {
                throw new DatabaseError("Error obteniendo turnos", error);
            });
    }

    reservarTurno({medico: medicoId, paciente: pacienteId, fechaHora, sede: sedeId, practica: practicaId}) {
        if (new Date(fechaHora) <= new Date()) throw new FechaPasadaError();
        return Promise.all([this.medicoRepository.findMedicoById(medicoId),
            this.pacienteRepository.findById(pacienteId),
            this.practicaService.findPractica(practicaId)])
            .then(([medico, paciente, practica]) => {
                const sede = medico.disponibilidades.find(d => d.sede._id.toString() === sedeId)?.sede;
                if (!sede) throw new SedeInvalidaError(sedeId);

                if (!this.medicoRepository.atiendePractica(medico._id, practica._id)) throw new PracticaNoOfrecidaError();

                const turno = new Turno(
                    null, medico, paciente, new Date(fechaHora), sede, practica
                );

                // TODO: const costo = paciente.getObraSocial().costo(practica);

                turno.setCosto(practica.getCosto());
                turno.actualizarEstado(EstadoTurno.RESERVADO, paciente, "Reserva de turno");

                return this._turnoYaReservado(turno)
                    .then(yaReservado => {
                        if (yaReservado) throw new TurnoNoDisponibleError();
                        return this.turnoRepository.create(turno);
                    });
            });
    }

    actualizarEstado(id, estadoActualizacion) {
        const {estado, motivo, usuarioId} = estadoActualizacion;
        return this.getById(id)
            .then(turno => {
                return this.usuarioRepository.findById(usuarioId)
                    .then(usuario => {
                        if (!usuario) throw new UsuarioNotFound(usuarioId);
                        turno.actualizarEstado(estado, usuario, motivo);
                        return this.turnoRepository.save(turno);
                    });
            });
    }


    cambiarTurno(turnoId, {nuevaFechaHora, usuarioId}) {
        return this.getById(turnoId)
            .then(turno => {
                turno._validarAnticipacion();
                if (new Date(nuevaFechaHora) <= new Date()) throw new FechaPasadaError();

                return this._turnoYaReservado({
                    medico: turno.medico._id ?? turno.medico,
                    fechaHora: new Date(nuevaFechaHora)
                })
                    .then(yaReservado => {
                        if (yaReservado) throw new TurnoNoDisponibleError();

                        turno.fechaHora = new Date(nuevaFechaHora);
                        turno.historialEstados.push({
                            estado: turno.estado,
                            usuario: usuarioId,
                            motivo: "Cambio de turno",
                        });

                        return this.turnoRepository.save(turno);
                    });
            });
    }

    getHistorialPaciente(pacienteId) {
        //faltaria comprobar?
        return this.turnoRepository.findByPaciente(pacienteId);
    }

    getHistorialPacientePorMedico(medicoId, pacienteId) {
        //faltaria comprobar?
        return this.turnoRepository.findByMedicoYPaciente(medicoId, pacienteId);
    }

    _resolverMedicosYPracticas(medicoId, practicaId) {
        const medicosPromise = medicoId
            ? this.medicoRepository.findMedicoById(medicoId).then(medico => [medico])
            : this.medicoRepository.getAll();

        return medicosPromise.then(medicos =>
            this._combinarMedicosPracticas(medicos, practicaId)
        );
    }

    _combinarMedicosPracticas(medicos, practicaId) {
        return medicos.flatMap(medico => {
            if (practicaId) {
                const practica = medico.practicaPorId(practicaId);
                return practica ? [{medico, practica}] : [];
            }
            return medico.practicasQueOfrece().map(practica => ({medico, practica}));
        });
    }

    _resolverFechas(desde, hasta) {
        const fechaDesde = desde ? new Date(desde) : new Date();
        const fechaHasta = hasta ? new Date(hasta) : this._sumarDias(fechaDesde, 7);
        return {fechaDesde, fechaHasta};
    }

    _sumarDias(fecha, cantidadDias) {
        const nuevaFecha = new Date(fecha);
        nuevaFecha.setDate(fecha.getDate() + cantidadDias);
        return nuevaFecha;
    }

    _filtrarNoDisponibles(turnosPosibles) {
        return Promise.all(
            turnosPosibles.map(turno => this._turnoYaReservado(turno))
        ).then(ocupaciones =>
            turnosPosibles.filter((_, i) => !ocupaciones[i])
        );
    }

    _turnoYaReservado(turno) {
        return this.turnoRepository.findByActivoAndSolapadoCon(turno)
            .then(turnos => turnos.length > 0);
    }

}



/* export default class TurnoService {
  constructor({
    turnoRepository = new TurnoRepository(),
    medicoRepository = new medicoRepository(),
    pacienteRepository = new pacienteRepository(),
    practicaService = new PrestacionService(),
    agenda = new Agenda(),
  } = {}) {
    this.turnoRepository = turnoRepository;
    this.medicoRepository = medicoRepository;
    this.pacienteRepository = pacienteRepository;
    this.practicaService = practicaService;
    this.agenda = agenda;
  }

  getTurnosDisponibles({ medicoId, practicaId, sedeId, fechaDesde, fechaHasta }) {
    const {fechaDesde: desde, fechaHasta: hasta} = this._resolverFechas(fechaDesde, fechaHasta);

    return this._resolverMedicosYPracticas(medicoId, practicaId)
        .then(medicosYPracticas => {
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
    const medicosPromise = medicoId ? this.medicoRepository.findMedicoById(medicoId).then(medico => [medico]) : this.medicoRepository.getAll();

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

    const medico = this.medicoRepository.findMedicoById(medicoId);
    const paciente = this.pacienteRepository.findById(pacienteId);

    const practica = this.practicaService.findPractica(practicaId);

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
} */