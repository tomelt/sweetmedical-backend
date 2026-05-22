import {
  notificacionSchema,
  filtroNotificacionSchema,
} from "../schemas/zodSchemas/notificacion.schema.js";

import {
  InvalidNotificacionError,
  InvalidFiltroNotificacionError,
} from "../errors/notificacion.errores.js";

export class NotificacionValidator {
  validarNotificacion(unaNotificacion) {
    const resultadoNotificacion = notificacionSchema.safeParse(unaNotificacion)

    if (!resultadoNotificacion.success) {
      throw new InvalidNotificacionError(unaNotificacion)
    }
    return resultadoNotificacion.data
  }
  
  validarFiltroNotificacion(unFiltro) {
    const resultadoFiltro = filtroNotificacionSchema.safeParse(unFiltro)
    if (!resultadoFiltro.success) {
        throw new InvalidFiltroNotificacionError(unFiltro)
    }
   
    const filtros = {}
    
    if (resultadoFiltro.data.leida !== undefined) {
        filtros.leida = resultadoFiltro.data.leida === "true"
    }
    
    return filtros
}
}
export default new NotificacionValidator();