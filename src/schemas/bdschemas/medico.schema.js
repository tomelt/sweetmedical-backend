import mongoose from "mongoose";
import Medico from "../../models/medico.model.js";
import {disponibilidadSchema}  from "./disponibilidad.schema.js";

const medicoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    matricula: { type: String, required: true },
    disponibilidades: [disponibilidadSchema],
    especialidades: [{ type: mongoose.Schema.Types.ObjectId, ref: "Especialidad" }]
});

medicoSchema.loadClass(Medico);
export const MedicoModel = mongoose.model("Medico", medicoSchema);