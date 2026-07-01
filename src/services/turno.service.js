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
import PacienteService from "../services/paciente.service.js";
import MedicoRepository from "../repositories/medico.repository.js";
import {UsuarioRepository} from "../repositories/usuario.repository.js";
import {UsuarioNotFound} from "../errors/usuario.errors.js";
import { NotificacionService } from "./notificacion.service.js";

export default class TurnoService {
    constructor({
                    notificacionService = new NotificacionService(),
                    turnoRepository = new TurnoRepository(),
                    medicoRepository = new MedicoRepository(),
                    pacienteService = new PacienteService(),
                    agenda = new Agenda(),
                    usuarioRepository = new UsuarioRepository()
                } = {}) {
        this.notificacionService = notificacionService;
        this.turnoRepository = turnoRepository;
        this.medicoRepository = medicoRepository;
        this.pacienteService = pacienteService;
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

    getTurnosDisponibles({userId, medicoId, practicaId, sedeId, fechaDesde, fechaHasta}) {
        const {fechaDesde: desde, fechaHasta: hasta} = this._resolverFechas(fechaDesde, fechaHasta);

        return Promise.all([
            this._resolverMedicosYPracticas(medicoId, practicaId),
            this.pacienteService.getByUsuarioId(userId)
        ])
        .then(([medicosYPracticas, paciente]) => {
            let turnosPosibles = medicosYPracticas.flatMap(({medico, practica}) => {
                    return this.agenda.generarTurnos(practica, medico, desde, hasta)
                }
            );

            if (sedeId) {
                turnosPosibles = turnosPosibles.filter(turno => turno.esEnSede(sedeId));
            }

            return this._filtrarNoDisponibles(turnosPosibles)
                .then(turnos => {
                    turnos.forEach(turno => {
                        const practica = turno.getPractica();
                        const plan = paciente.getPlan();
                        turno.setCostoConPlan(plan.costo(practica));
                    });
                    return turnos;
                });
        });
    }

    reservarTurno({userId: userId, medico: medicoId, fechaHora, sede: sedeId, practica: practicaId}) {
        if (new Date(fechaHora) <= new Date()) throw new FechaPasadaError();
        return Promise.all([
            this.medicoRepository.findMedicoById(medicoId),
            this.pacienteService.getByUsuarioId(userId)
        ])
        .then(([medico, paciente]) => {
            const sede = medico.disponibilidades.find(d => d.sede._id.toString() === sedeId)?.sede;

            if (!sede) throw new SedeInvalidaError(sedeId);

            const practica = medico.getPractica(practicaId);
            if (!practica) throw new PracticaNoOfrecidaError();

            const turno = new Turno(
                null, medico, paciente, new Date(fechaHora), sede, practica);

            turno.actualizarEstado(EstadoTurno.RESERVADO, paciente, "Reserva de turno");

            const planPaciente = paciente.getPlan();
            turno.setCostoConPlan(planPaciente.costo(practica));

            return this._turnoYaReservado(turno)
                .then(yaReservado => {
                    if (yaReservado) throw new TurnoNoDisponibleError();
                    return this.turnoRepository.create(turno);
                })
                .then(turnoCreado => {
                    const mensaje = `${paciente.nombre} ${paciente.apellido} reservó un turno de ${practica.nombre} para el ${new Date(fechaHora).toLocaleString('es-AR')}`;
                    return this.notificacionService.createNotificacion(medico.usuario, { remitente: paciente.usuario, mensaje })
                        .then(() => turnoCreado);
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
                    })
                    .then(turnoGuardado =>
                        this._notificarCambioEstado(turnoGuardado, estado, usuarioId)
                            .then(() => turnoGuardado)
                    );
            });
    }

    _notificarCambioEstado(turno, estado, usuarioId) {
        const medicoUsuarioId = turno.medico.usuario;
        const pacienteUsuarioId = turno.paciente.usuario;
        const fecha = turno.fechaYHora.toLocaleString('es-AR');
        const practica = turno.practica.nombre;

        if (estado === EstadoTurno.CONFIRMADO) {
            return this.notificacionService.createNotificacion(
                pacienteUsuarioId,
                { remitente: medicoUsuarioId, mensaje: `Tu turno de ${practica} para el ${fecha} fue confirmado` }
            );
        }

        if (estado === EstadoTurno.CANCELADO) {
            const cancelaMedico = usuarioId === medicoUsuarioId.toString();
            const destinatario = cancelaMedico ? pacienteUsuarioId : medicoUsuarioId;
            const remitente = cancelaMedico ? medicoUsuarioId : pacienteUsuarioId;
            const mensaje = cancelaMedico
                ? `Tu turno de ${practica} para el ${fecha} fue cancelado por el médico`
                : `${turno.paciente.nombre} ${turno.paciente.apellido} canceló el turno de ${practica} para el ${fecha}`;
            return this.notificacionService.createNotificacion(destinatario, { remitente, mensaje });
        }

        return Promise.resolve();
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
            return medico.practicasQueOfrece().map(practica => {
                return {medico, practica}
            });
        });
    }

    _resolverFechas(desde, hasta) {  // ← un solo guión bajo
    const parsearFechaLocal = (fechaStr) => {
        const [year, month, day] = fechaStr.toString().split('T')[0].split('-').map(Number);
        return new Date(year, month - 1, day, 0, 0, 0);
    };

    const fechaDesde = desde ? parsearFechaLocal(desde) : new Date();
    const fechaHasta = hasta ? new Date(parsearFechaLocal(hasta).setHours(23, 59, 59)) : this._sumarDias(fechaDesde, 7);
    
    return { fechaDesde, fechaHasta };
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