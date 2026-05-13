import {
  ReservarTurnoReqSchema,
  FiltroTurnosDisponibles,
  ActualizarEstadoReqSchema,
} from "../schemas/zodSchemas/turno.schemas.js";
import { ValidationError } from "../errors/turno.errors.js";

export class TurnoValidator {
  
    validarReservaTurno(body) {
        const result = ReservarTurnoReqSchema.safeParse(body);
        if (!result.success) {
            throw new ValidationError("Datos de reserva inválidos", result.error.issues);
        }
        return Promise.resolve(result.data);
    }
    
    validarFiltroTurnosDisponibles(params) {
        const result = FiltroTurnosDisponibles.safeParse(params);
        if (!result.success) {
            throw new ValidationError("Filtro inválido", result.error.issues);
        }
        return Promise.resolve(result.data);
    }

    validarActualizarEstado(body) {
        const result = ActualizarEstadoReqSchema.safeParse(body);
        if (!result.success) {
            throw new ValidationError("Datos de actualización inválidos", result.error.issues);
        }
        return Promise.resolve(result.data);
    }
}

export default new TurnoValidator();
