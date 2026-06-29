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
} from "../errors/turno.errors.js";
import PrestacionService from "../services/practica.service.js";
import MedicoRepository from "../repositories/medico.repository.js";
import {PacienteRepository} from "../repositories/paciente.repository.js";
import {UsuarioRepository} from "../repositories/usuario.repository.js";
import {UsuarioNotFound} from "../errors/usuario.errors.js";
import { NotificacionService } from "./notificacion.service.js";

export default class TurnoService {
    constructor({
                    notificacionService = new NotificacionService(),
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

                return this._filtrarNoDisponibles(turnosPosibles)
                        .then(turnos => {
                            turnos.forEach(turno => {
                                turno.setCosto(turno.getPractica().costo)
                            });
                            return turnos;
                        });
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

    getHistorialPaciente(pacienteId) {
        return this.turnoRepository.findByPacienteId(pacienteId);
    }

    _resolverMedicosYPracticas(medicoId, practicaId) {
        const medicosPromise = medicoId
            ? this.medicoRepository.findMedicoById(medicoId).then(medico => [medico])
            : this.medicoRepository.findAll();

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
        const fechaDesde = desde ? new Date(desde.toISOString().split('T')[0] + 'T00:00:00') : new Date();
        const fechaHasta = hasta ? new Date(hasta.toISOString().split('T')[0] + 'T23:59:59') : this._sumarDias(fechaDesde, 7);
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

    getTurnosMedico(medicoId) {
    return this.turnoRepository.findByMedicoId(medicoId);
    }


}