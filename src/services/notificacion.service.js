import { NotificacionRepository } from "../repositories/notificacion.repository.js";
import { Notificacion } from "../models/notificacion.model.js";
import { NotificacionNotFound } from "../errors/notificacion.errores.js";

export class NotificacionService{
    constructor({ notificacionRepository = new NotificacionRepository() } = {}) {
        this.notificacionRepository = notificacionRepository;
    }

    toDTO(notificacion) {
        return {
            id: notificacion.id || notificacion._id,
            destinatario: notificacion.destinatario,
            remitente: notificacion.remitente,
            mensaje: notificacion.mensaje,
            leida: notificacion.leida,
            fechaHoraCreacion: notificacion.fechaHoraCreacion,
            fechaHoraLeida: notificacion.fechaHoraLeida,
        };
    }

    getNotificaciones(idUsuario, filtros ={}){
        return this.notificacionRepository.findByDestinatario(idUsuario, filtros)
        .then((notificaciones) => notificaciones.map((notificacion) => this.toDTO(notificacion)))
    }

    createNotificacion(idUsuario, data){

        const notificacion = new Notificacion(
            idUsuario,
            data.remitente,
            data.mensaje,
        )
        return this.notificacionRepository.save(notificacion)
        .then((notificacionGuardada) => this.toDTO(notificacionGuardada))
    
    }

  updateNotificacion(idUsuario, idNotificacion) {
    return this.notificacionRepository
      .findByIdAndDestinatario(idNotificacion, idUsuario)
      .then((notificacion) => {
        if (!notificacion) {
          throw new NotificacionNotFound(idNotificacion);
        }

        notificacion.marcarComoLeida();

        return this.notificacionRepository.update(notificacion);
      })
      .then((notificacionActualizada) => this.toDTO(notificacionActualizada))
  }
}