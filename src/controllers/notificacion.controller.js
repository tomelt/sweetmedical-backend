import { NotificacionService } from "../services/notificacion.service.js";
import NotificacionValidator from "../validators/notificacion.validator.js";

export class NotificacionController{
  constructor({ notificacionService = new NotificacionService() } = {}) {
    this.notificacionService = notificacionService;
    this.notificacionValidator = new NotificacionValidator();
    }
    
    // GET Notificaciones
    
    getNotificaciones(req, res, next) {
        try {
            const filtros = this.notificacionValidator.validarFiltroNotificacion(req.query);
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
            const data = this.notificacionValidator.validarNotificacion(req.body);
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
    
    extraerFiltros(query) {
        const filtros = {};
        
        if (query.leida !== undefined) {
            filtros.leida = query.leida === "true";
        }
        
        return filtros;
    }

}