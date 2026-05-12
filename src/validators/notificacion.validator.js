import {
  notificacionSchema,
  filtroNotificacionSchema,
} from "../schemas/notificacion.schema.js";

import {
  InvalidNotificacionError,
  InvalidFiltroNotificacionError,
} from "../errors/notificacion.errores.js";

export default class NotificacionValidator {
  validarNotificacion(unaNotificacion) {
    const resultadoNotificacion = notificacionSchema.safeParse(unaNotificacion);

    if (!resultadoNotificacion.success) {
      throw new InvalidNotificacionError(unaNotificacion);
    }
    return resultadoNotificacion.data;
  }

  validarFiltroNotificacion(unFiltro) {
    if (Object.keys(unFiltro).length === 0) {
      return {};
    }

    const resultadoFiltro = filtroNotificacionSchema.safeParse(unFiltro);

    if (!resultadoFiltro.success) {
      throw new InvalidFiltroNotificacionError(unFiltro);
    }

    return {
      leida: resultadoFiltro.data.leida === "true",
    };
  }
}