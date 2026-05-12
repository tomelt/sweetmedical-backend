import zodValidator from '../validators/zod.validator.js';

export default class TurnoController {
    constructor(turnoService) {
        this.turnoService = turnoService;
    }

    findById(req, res, next){
        return this.turnoService.findById(req.params.id)
            .then(turno => res.json(turno))
            .catch(err => next(err));
    }

    findAllDisponibles(req, res, next){
        return this.turnoService.findAllDisponibles()
            .then(filtro => this.turnoService.findAllDisponibles(filtro))
            .then(turnos => res.json(turnos))
            .catch(err => next(err));
    }

    create(req, res, next){
        const data = zodValidator.validarReservaTurno(req.body);

        return this.turnoService.create(data)
            .then(turno => res.status(201).json(turno))
            .catch(err => next(err));
    }

    update(req, res, next){
        const data = zodValidator.validarActualizarEstado(req.body);

        return this.turnoService.update(req.params.id, data)
            .then(turno => res.json(turno))
            .catch(err => next(err));
    }
}