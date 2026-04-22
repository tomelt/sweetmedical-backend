import { MedicoError } from "../errors/medico.errores.js";

function errorHandler(error, _req, res, next) {
  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({
      message: "Error de parseo del JSON.",
      error: error.message,
    });
  }

  if (error instanceof MedicoError) {
    return res.status(error.status).json({
      error: error.message,
    });
  }

  if (error instanceof Error) {
    return res.status(500).json({
      message: "Error interno del servidor.",
      error: error.message,
    });
  }

  return next(error);
}

export default errorHandler;
