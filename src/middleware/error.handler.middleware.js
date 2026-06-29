import { TurnoError } from "../errors/turno.errors.js";
import { MedicoError } from "../errors/medico.errores.js";
import { PacienteError } from "../errors/paciente.errors.js";
import { UsuarioError } from "../errors/usuario.errors.js";
import { NotificacionError } from "../errors/notificacion.errores.js";
import { InvalidUsuarioError } from "../errors/usuario.errors.js";

function errorHandler(error, _req, res, next) {
  if (error.status && error.status < 500) {
    return res.status(error.status).json({
        error: error.message,
        name: error.name || 'Error'
    });
}

  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({
      message: "Error de parseo del JSON.",
      error: error.message,
    });
  }

  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern)[0];
    const mensaje = field === 'nombreUsuario' 
        ? 'El nombre de usuario ya está en uso'
        : `El campo ${field} ya está en uso`;
    return res.status(400).json({
        error: mensaje,
        campo: field
    });
}

  if (error instanceof TurnoError) {
      const response = { error: error.message };
      if (error.detalles) response.detalles = error.detalles;
      return res.status(error.status).json(response);
  }
  
  if (error instanceof MedicoError) {
    return res.status(error.status).json({
      error: error.message,
    });
  }
  
  if (error instanceof NotificacionError) {
    return res.status(error.status).json({
      error: error.message,
    });
  }

  if (error instanceof PacienteError) {
      return res.status(error.status).json({
      error: error.message,
    });
  }

  if (error instanceof InvalidUsuarioError) {
    return res.status(400).json({
      error: 'Error de validación',
      errores: error.errores,
      erroresDetallados: error.erroresDetallados
      });
    }

  if (error instanceof UsuarioError) {
      return res.status(error.status).json({
      error: error.message,
    });
  }

  /*  TODO
  if (error instanceof PlanError) {
    return res.status(error.status).json({
      error: error.message,
    });
  }
  */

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
