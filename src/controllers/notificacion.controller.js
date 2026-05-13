import { NotificacionService } from "../services/notificacion.service.js";
import notificacionValidator from "../validators/notificacion.validator.js";

export class NotificacionController{
  constructor({ notificacionService = new NotificacionService() } = {}) {
    this.notificacionService = notificacionService;
   }
    
    // GET Notificaciones
    
    getNotificaciones(req, res, next) {
        try {
            const filtros = notificacionValidator.validarFiltroNotificacion(req.query);
            return this.notificacionService
            .getNotificaciones(req.params.usuarioId, filtros)
            .then((notificaciones) => res.status(200).json(notificaciones))
            .catch(next);
        } catch (error) {
        next(error);
        }
    } 

    // POST notificaciones
    createNotificacion(req, res, next) {
        try {
            const data = notificacionValidator.validarNotificacion(req.body);
            return this.notificacionService
            .createNotificacion(req.params.usuarioId, data)
            .then((notificacion) => res.status(201).json(notificacion))
            .catch(next);
        } catch (error) {
            next(error);
        }
    }

    //PATCH LEIDA
    updateNotificacion(req, res, next) {
        return this.notificacionService
        .updateNotificacion(req.params.usuarioId, req.params.idNotificacion)
        .then((notificacion) => res.status(200).json(notificacion))
        .catch(next);
    }
    

}