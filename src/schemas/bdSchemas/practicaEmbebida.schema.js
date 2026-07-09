import mongoose from "mongoose";

export const practicaEmbebidaSchema = new mongoose.Schema({
    practica: { type: mongoose.Schema.Types.ObjectId, ref: "Practica", required: true },
    especialidad: { type: mongoose.Schema.Types.ObjectId, ref: "Especialidad", required: true },
    nombre: { type: String, required: true },
    codigo: { type: Number, required: true },
    duracionTurnoEnMins: { type: Number, required: true },
    costo: { type: Number, required: true },
    eliminado: { type: Boolean, default: false }
});

practicaEmbebidaSchema.methods.getCosto = function() { return this.costo; };
practicaEmbebidaSchema.methods.getDuracionTurnoEnMins = function() { return this.duracionTurnoEnMins; };
practicaEmbebidaSchema.methods.getId = function() { return this._id; };