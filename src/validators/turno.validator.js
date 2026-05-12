import {
  ReservarTurnoReqSchema,
  FiltroTurnosDisponibles,
  ActualizarEstadoReqSchema,
} from "../schemas/turno.schemas.js";

export class TurnoValidator {
  validarReservaTurno(body) {
    return ReservarTurnoReqSchema.parseAsync(body);
  }

  validarFiltroTurnosDisponibles(params) {
    return FiltroTurnosDisponibles.parseAsync(params);
  }

  validarActualizarEstado(body) {
    return ActualizarEstadoReqSchema.parseAsync(body);
  }
}

export default new TurnoValidator();
