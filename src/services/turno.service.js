import TurnoRepository from '../repositories/turnoRepository.js';
import Turno from '../models/turno.js';
import Agenda from '../models/agenda.model.js';
import PrestacionService from '../services/practica.service.js';
import EstadoTurno from "../models/estadoTurno.js";
import { TurnoNotFound } from '../errors/turno.errors.js';

export default class TurnoService {
    constructor({
                    turnoRepository = TurnoRepository.instance(),
                    medicoService = MedicoService.instance(),
                    pacienteService = PacienteService.instance(),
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

        if(!medico.atiendePractica(practica)) throw Error(); // TODO crear error personalizado;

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

    /*
    eliminarTurno(id, parametros){
        const idNumerico = Number(id);
        const turnoElegido = this.turnoRepository.findById(idNumerico);

        if (turnoElegido.estadoTurno === 'CANCELADO') {
            //throw new Error('El turno ya está cancelado');
        }
    
    if (turnoElegido.estadoTurno === 'REALIZADO') {
            //throw new Error('No se puede cancelar un turno ya realizado');
        }

        const estadoAnterior = turnoElegido.estadoTurno;

        turnoElegido.estadoTurno = EstadoTurno.CANCELADO;

    }
*/
    // TODO se puede generar un objeto reserva (como un dto)
    reservarTurno({ medicoId, pacienteId, fechaHora, sedeId, practicaId }) {
        if (fechaHora <= new Date()) throw new Error(); // TODO crear este error personalizado

        const medico = this.medicoService.findById(medicoId);
        const paciente = this.pacienteService.findById(pacienteId);

        const practica = this.practicaService.findById(practicaId);

        const sede = medico.sedes.find(s => s.id === sedeId);
        if(!sede) throw new Error(); // TODO generar este error personalizado

        const costo = paciente.plan.calcularCosto(practica);

        const turnoAReservar = new Turno(null, medico, paciente, fechaHora, sede, practica);

        if(this._turnoYaReservado(turnoAReservar)) throw Error(); // TODO crear error personalizado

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