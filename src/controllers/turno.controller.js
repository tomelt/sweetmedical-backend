import turnoValidator from "../validators/turno.validator.js";
import {TurnoNotFound} from "../errors/turno.errors.js";
import TurnoService from "../services/turno.service.js";

//FALTA TURNO y TERMINAMOS
export default class TurnoController {
    constructor({turnoService = new TurnoService()} = {}) {
        this.turnoService = turnoService;
    }

    getTurnoById(req, res, next) {
        return this.turnoService
            .getById(req.params.id)
            .then((turno) => {
                return res.status(200).json(turno.toDto());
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
        return turnoValidator.validarReservaTurno(req.body)
            .then(data => this.turnoService.reservarTurno(data))
            .then(turno => res.status(201).json(turno.toDto()))
            .catch(next);
    }

    updateTurno(req, res, next) {
        return turnoValidator.validarActualizarEstado(req.body)
            .then((estadoActualizacion) =>
                this.turnoService.actualizarEstado(req.params.id, estadoActualizacion)
            )
            .then(turno => res.status(200).json(turno.toDto()))
            .catch(next);
    }

}


/* export default class TurnoController {
  constructor({ turnoService = new TurnoService() } = {}) {
    this.turnoService = turnoService;
  }

  getTurnoById(req, res) {
    return this.turnoService.getById(req.params.id).then((turno) => {
      if (!turno) throw new TurnoNotFound(req.params.id);
      return res.status(200).json(turno);
    });
  }

  getTurnosDisponibles(req, res, next) {
      return turnoValidator.validarFiltroTurnosDisponibles(req.query)
          .then(filtro => this.turnoService.getTurnosDisponibles(filtro))
          .then(turnos => {
            const turnosDisponibles = turnos.map(turno => turno.toTurnoDisponible());
            res.status(200).json(turnosDisponibles);
          })
          .catch(next); // pateo cualquier error que venga del validador o del service al handler.
  }

  createTurno(req, res) {
    const data = turnoValidator.validarReservaTurno(req.body);

    return this.turnoService
      .reservarTurno(data)
      .then((turno) => res.status(201).json(turno));
  }

  updateTurno(req, res) {
    const { estado, motivo } = turnoValidator.validarActualizarEstado(
      req.body,
    );

    return this.turnoService
      .actualizarEstado(req.params.id, estado, motivo)
      .then((turno) => res.status(200).json(turno));
  }
} */
