import mongoose from "mongoose";
import Practica from "../../models/practica.model.js";

const practicaSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true }
});

practicaSchema.loadClass(Practica);
export const PracticaModel = mongoose.model("Practica", practicaSchema);