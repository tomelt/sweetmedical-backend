import mongoose from "mongoose";
import Usuario from "../../models/usuario.model.js";

const UsuarioSchema = new mongoose.Schema({
  nombreUsuario: {
    type: String,
    required: true,
    trim: true,
  },

  contrasenia: {
    type: String,
    required: true,
  },
});

UsuarioSchema.loadClass(Usuario);

export const UsuarioModel = mongoose.model("Usuario",UsuarioSchema,"usuarios");