import mongoose from "mongoose";
import Practica from "../../models/practica.model.js";

export const practicaSchema = new mongoose.Schema({
    nombre: { type: String, required: true, unique: true, trim: true },
    costo: { type: Number, required: true },
    codigo: { type: Number, required: true },
    duracionTurnoEnMins: { type: Number, required: true }
});

practicaSchema.loadClass(Practica);
export const PracticaModel = mongoose.model("Practica", practicaSchema);