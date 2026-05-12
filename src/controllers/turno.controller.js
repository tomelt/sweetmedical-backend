import turnoValidator from "../validators/turno.validator.js";
import { TurnoNotFound } from "../errors/turno.errors.js";
import TurnoService from "../services/turno.service.js";

export default class TurnoController {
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
}
