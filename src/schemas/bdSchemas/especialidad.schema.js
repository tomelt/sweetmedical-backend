import mongoose from "mongoose";
import Especialidad from "../../models/especialidad.model.js";

const especialidadSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    practicas: [{ type: mongoose.Schema.Types.ObjectId, ref: "Practica" }]
});

especialidadSchema.loadClass(Especialidad);
export const EspecialidadModel = mongoose.model("Especialidad", especialidadSchema);
