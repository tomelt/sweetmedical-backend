import { NotificacionModel } from "../schemas/bdSchemas/notificacionSchema.js";


export class NotificacionRepository{
    constructor(){
       this.model = NotificacionModel
    }
    async findByDestinatario(idUsuario, filtros = {}) {
        return await this.model.find({
            destinatario: idUsuario,
            ...filtros,
        }).populate("destinatario", "nombreUsuario").populate("remitente", "nombreUsuario");
    }

    async findByIdAndDestinatario(idNotificacion, idUsuario) {
        return await this.model.findOne({
            _id: idNotificacion,
            destinatario: idUsuario,
        }).populate("destinatario", "nombreUsuario")
        .populate("remitente", "nombreUsuario");
    }
    
    async save(notificacion){
        return await this.model.create(notificacion)
    }
    
    async update(notificacion){
        return await this.model.findByIdAndUpdate(notificacion._id, notificacion,{
            new: true,
            runValidators: true,
        }).populate("destinatario", "nombreUsuario").populate("remitente", "nombreUsuario");
    }

    

}