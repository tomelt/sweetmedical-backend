import TurnoRepository from '../repositories/turno.repository.js';
import Turno from '../models/turno.model.js';
import Agenda from '../models/agenda.model.js';
import PrestacionService from '../services/practica.service.js';
import EstadoTurno from "../models/estadoTurno.model.js";
import { TurnoNotFound, FechaPasadaError, SedeInvalidaError, PracticaNoOfrecidaError, TurnoNoDisponibleError } from '../errors/turno.errors.js';
import { MedicoService } from './medico.service.js';
import PacienteService from './paciente.service.js';
export default class TurnoService {
    constructor({
                    turnoRepository = TurnoRepository.instance(),
                    medicoService = new MedicoService(),
                    pacienteService = new PacienteService(),
                    practicaService = PrestacionService.instance(),
                    agenda = new Agenda()
                } = {}) {
        this.turnoRepository = turnoRepository;
        this.medicoService = medicoService;
        this.pacienteService = pacienteService;
        this.practicaService = practicaService;
        this.agenda = agenda;
    }

    static instance() {
        this._instance ||= new this();
        return this._instance;
    }

    findTurnosDisponibles(medicoId, practicaId, fechaDesde, fechaHasta){
        const medico = this.medicoService.findById(medicoId);

        const practica = this.practicaService.findById(practicaId);

        if(!medico.atiendePractica(practica)) throw new PracticaNoOfrecidaError();

        fechaDesde = fechaDesde ?? new Date();
        fechaHasta = fechaHasta ?? this._sumarDias(fechaDesde, 7);

        const turnosPosibles = this.agenda.generarTurnos(practica, medico, fechaDesde, fechaHasta);

        return turnosPosibles.filter(turno => !this._turnoYaReservado(turno));
    };

    findById(id) {
        const idNumerico = Number(id);
        return this.turnoRepository.findById(idNumerico);
    };

    actualizarEstado(id, nuevoEstado, motivo) {
        return this.turnoRepository.findById(id)
        .then(turno => {
            if (!turno) throw new TurnoNotFound(id);
            
            // El Turno valida internamente la transición (cancelación tardía, etc.)
            turno.actualizarEstado(nuevoEstado, turno.paciente, motivo ?? 'Actualización de estado');
            
            return this.turnoRepository.save(turno);
        });
    }

    // TODO se puede generar un objeto reserva (como un dto)
    reservarTurno({ medicoId, pacienteId, fechaHora, sedeId, practicaId }) {
        if (fechaHora <= new Date()) throw new FechaPasadaError();

        const medico = this.medicoService.findById(medicoId);
        const paciente = this.pacienteService.findById(pacienteId);

        const practica = this.practicaService.findById(practicaId);

        const sede = medico.sedes.find(s => s.id === sedeId);
        if(!sede) throw new SedeInvalidaError(sedeId);

        if (!medico.atiendePractica(practica)) throw new PracticaNoOfrecidaError();

        const costo = practica.getCosto() // TODO estaria bueno que se calculase en base al plan paciente.plan.calcularCosto(practica);

        const turnoAReservar = new Turno(null, medico, paciente, fechaHora, sede, practica);

        if(this._turnoYaReservado(turnoAReservar)) throw new TurnoNoDisponibleError();

        turnoAReservar.setCosto(costo);
        turnoAReservar.actualizarEstado(EstadoTurno.RESERVADO, paciente, 'Reserva de turno'); // TODO estaria bueno recibir el motivo

        return this.turnoRepository.save(turnoAReservar);
    }

    _sumarDias(fecha, cantidadDias) {
        const nuevaFecha = new Date(fecha);
        nuevaFecha.setDate(fecha.getDate() + cantidadDias);

        return nuevaFecha;
    }

    _turnoYaReservado(turno) {
        const duracionTurnoMins = turno.getPractica().getDuracionTurnoEnMins();

        const fechaDesde = turno.getFecha();
        const fechaHasta = new Date( fechaDesde.getTime()+ duracionTurnoMins * 60 * 1000);

        const reservados = this.turnoRepository.findByMedicoAndFechaBetween(turno.getMedico(), turno.getFecha(), fechaHasta);

        return reservados.some(turnoReservado => turnoReservado.solapadoCon(turno));
    }
}