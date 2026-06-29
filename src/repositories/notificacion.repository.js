import { NotificacionModel } from "../schemas/bdSchemas/notificacionSchema.js";

export class NotificacionRepository{
    constructor(){
       this.model = NotificacionModel
    }


    findByDestinatario(idUsuario, filtros = {}) {
        return this.model.find({
            destinatario: idUsuario,
            ...filtros,
        }).populate("destinatario", "nombreUsuario").populate("remitente", "nombreUsuario");
    }

    findByIdAndDestinatario(idNotificacion, idUsuario) {
        return this.model.findOne({
            _id: idNotificacion,
            destinatario: idUsuario,
        }).populate("destinatario", "nombreUsuario").populate("remitente", "nombreUsuario");
    }
    
    save(notificacion){
        return this.model.create(notificacion)
    }
    
    update(notificacion){
        return this.model.findByIdAndUpdate(notificacion._id, notificacion,{
            new: true,
            runValidators: true,
        }).populate("destinatario", "nombreUsuario").populate("remitente", "nombreUsuario");
    }

    

}