import validateTurnoZod from '../utils/validateTurnoZod.js';
import { TurnoNotFound } from '../errors/turno.errors.js';
import TurnoService from '../services/turno.service.js';

class TurnoController {
    constructor({ turnoService = TurnoService.instance() } = {}) {
        this.turnoService = turnoService;
    }

    static instance() {
        this._instance ||= new this();
        return this._instance;
    }

    getTurnoById(req, res) {
        return this.turnoService.findById(req.params.id)
            .then(turno => {
                if (!turno) throw new TurnoNotFound(req.params.id);
                return res.status(200).json(turno);
            });
    }

    getTurnosDisponibles(req, res,) {
        const { medicoId, practicaId, fechaDesde, fechaHasta } = validateTurnoZod.validarTurnosDisponiblesQuery(req.body);

        return this.turnoService.findTurnosDisponibles(medicoId, practicaId, fechaDesde, fechaHasta)
            .then(turnos => res.status(200).json(turnos));
    }

    createTurno(req, res) {
        const data = validateTurnoZod.validarReservaTurno(req.body);

        return this.turnoService.reservarTurno(data)
            .then(turno => res.status(201).json(turno));
    }

    updateTurno(req, res) {
        const { estado, motivo } = validateTurnoZod.validarActualizarEstado(req.body);

        return this.turnoService.actualizarEstado(req.params.id, estado, motivo)
            .then(turno => res.status(200).json(turno));
    }
}

export default TurnoController;