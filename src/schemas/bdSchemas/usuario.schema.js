import mongoose from "mongoose";
import Usuario from "../../models/usuario.model.js";

const UsuarioSchema = new mongoose.Schema({
    nombreUsuario: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    contrasenia: {
        type: String,
        required: true
    },
    rol: {
        type: String,
        enum: ['paciente', 'medico'],
        required: true
    }
}, {
    timestamps: true,
    collection: 'Usuario'
});

UsuarioSchema.loadClass(Usuario);

export const UsuarioModel = mongoose.model('Usuario', UsuarioSchema);