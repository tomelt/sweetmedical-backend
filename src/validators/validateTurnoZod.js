import {
  ReservarTurnoReqSchema,
  TurnosDisponiblesReqSchema,
  ActualizarEstadoReqSchema,
} from "../schemas/turno.schemas.js";
import { ValidationError } from "../errors/turno.errors.js";

export class ValidateTurnoZod {
  validarReservaTurno(body) {
    const result = ReservarTurnoReqSchema.parseAsync(body);
    if (!result.success) {
      throw new ValidationError("Datos de reserva inválidos", result.error.issues);
    }
    return result.data;
  }

  validarTurnosDisponiblesQuery(body) {
    const result = TurnosDisponiblesReqSchema.parseAsync(body);
    if (!result.success) {
      throw new ValidationError("Parámetros inválidos", result.error.issues);
    }
    return result.data;
  }

  validarActualizarEstado(body) {
    const result = ActualizarEstadoReqSchema.parseAsync(body);
    if (!result.success) {
      throw new ValidationError("Datos de actualización inválidos",result.error.issues);
    }
    return result.data;
  }
}

export default new ValidateTurnoZod();
