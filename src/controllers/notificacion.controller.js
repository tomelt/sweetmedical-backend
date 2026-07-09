import { NotificacionService } from "../services/notificacion.service.js";
import NotificacionValidator from "../validators/notificacion.validator.js";

export class NotificacionController{
  constructor({ notificacionService = new NotificacionService() } = {}) {
    this.notificacionService = notificacionService;
    this.notificacionValidator = new NotificacionValidator();
   }
    
    //Resuelvo que sean promises y no try and catch

    // GET Notificaciones
    getNotificaciones(req, res, next) {
        const data = this.notificacionValidator.validarFiltroNotificacion(req.query);
        this.notificacionService.getNotificaciones(req.params.usuarioId, data)
        .then((notificaciones) => res.status(200).json(notificaciones))
        .catch(next);
    }

    // POST notificaciones
    createNotificacion(req, res, next) {
        const data = this.notificacionValidator.validarNotificacion(req.body);
        this.notificacionService.createNotificacion(req.params.usuarioId, data)
        .then((notificacion) => res.status(201).json(notificacion))
        .catch(next);
    }

    //PATCH LEIDA
    updateNotificacion(req, res, next) {
        return this.notificacionService
        .updateNotificacion(req.params.usuarioId, req.params.idNotificacion)
        .then((notificacion) => res.status(200).json(notificacion))
        .catch(next);
    }
    

}