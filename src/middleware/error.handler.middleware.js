import { TurnoError } from "../errors/turno.errors.js";
import { MedicoError } from "../errors/medico.errors.js";
import { PacienteError } from "../errors/paciente.errors.js";
import { UsuarioError } from "../errors/usuario.errors.js";
import { NotificacionError } from "../errors/notificacion.errores.js";
import { ServicioError } from "../errors/servicio.errores.js";
import { DisponibilidadError } from "../errors/disponibilidad.errors.js";
import { PlanError } from "../errors/plan.errors.js";
import { ObraSocialError } from "../errors/obraSocial.errors.js";

function errorHandler(error, _req, res, next) {
  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({
      message: "Error de parseo del JSON.",
      error: error.message,
    });
  }

  if (error instanceof TurnoError) {
    const response = { error: error.message };
    if (error.detalles) response.detalles = error.detalles;
    return res.status(error.status).json(response);
  }

  if (error instanceof MedicoError) {
    const response = { error: error.message };
    if (error.detalles) response.detalles = error.detalles;
    return res.status(error.status).json(response);
  }

  if (error instanceof NotificacionError) {
    return res.status(error.status).json({
      error: error.message,
    });
  }
  

  if (error instanceof PacienteError) {
    const response = { error: error.message };
    if (error.detalles) response.detalles = error.detalles;
    return res.status(error.status).json(response);
  }

  if (error instanceof UsuarioError) {
      return res.status(error.status).json({
      error: error.message,
    });
  }

  if (error instanceof PlanError) {
    return res.status(error.status).json({
      error: error.message,
    });
  }

  if (error instanceof ObraSocialError) {
    return res.status(error.status).json({
      error: error.message,
    });
  }

  if (error instanceof ServicioError) {
    const response = { error: error.message };
    if (error.detalles) response.detalles = error.detalles;
    return res.status(error.status).json(response);
  }

  if (error instanceof DisponibilidadError) {
    const response = { error: error.message };
    if (error.detalles) response.detalles = error.detalles;
    return res.status(error.status).json(response);
  }

  if (error.name === "CastError" && error.kind === "ObjectId") {
    return res.status(400).json({
      error: `El id '${error.value}' no es válido`,
    });
  }

  if (error instanceof Error) {
    return res.status(500).json({
      message: "Error interno del servidor.",
      error: error.message,
      stack: error.stack
    });
  }

  return next(error);
}

export default errorHandler;
