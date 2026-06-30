import turnoValidator from "../validators/turno.validator.js";
import TurnoService from "../services/turno.service.js";

export default class TurnoController {
    constructor({turnoService = new TurnoService()} = {}) {
        this.turnoService = turnoService;
    }

    getTurnoById(req, res, next) {
        return this.turnoService
            .getById(req.params.id)
            .then((turno) => {
                return res.status(200).json(turno.toTurnoReservado());
            })
            .catch(next);
    }

    getTurnosDisponibles(req, res, next) {
        return turnoValidator.validarFiltroTurnosDisponibles(req.query)
            .then(filtro => this.turnoService.getTurnosDisponibles(filtro))
            .then(turnos => {
                const turnosDisponibles = turnos.map(turno => turno.toTurnoDisponible());
                res.status(200).json(turnosDisponibles);
            })
            .catch(next);
    }

    createTurno(req, res, next) {
        const data = {...req.body, userId: req.query.userId};
        return turnoValidator.validarReservaTurno(data)
            .then(data => this.turnoService.reservarTurno(data))
            .then(turno => res.status(201).json(turno.toTurnoReservado()))
            .catch(next);
    }

    updateTurno(req, res, next) {
        return turnoValidator.validarActualizarEstado(req.body)
            .then((estadoActualizacion) =>
                this.turnoService.actualizarEstado(req.params.id, estadoActualizacion)
            )
            .then(turno => res.status(200).json(turno.toTurnoReservado()))
            .catch(next);
    }
}