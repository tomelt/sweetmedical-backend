import mongoose from "mongoose";
import { Notificacion } from "../../models/notificacion.model.js";
import { UsuarioModel } from "./usuario.schema.js";

const NotificacionSchema = new mongoose.Schema({
    destinatario:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true,
    },
    remitente: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true,
    },
    mensaje:{
        type: String,
        required: true,
        trim: true, 
    },
    fechaHoraCreacion:{
        type: Date,
        required: true,
        default: Date.now 
    },
    fechaHoraLeida:{
        type: Date,
        default: null,
    },
    leida:{
        type: Boolean,
        required: true,
        default: false,
        
    }
    })

NotificacionSchema.loadClass(Notificacion);

export const NotificacionModel = mongoose.model('Notificacion', NotificacionSchema, "notificaciones"); 