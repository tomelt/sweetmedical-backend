import mongoose from "mongoose";
import Medico from "../../models/medico.model.js";
import {disponibilidadSchema}  from "./disponibilidad.schema.js";

export const medicoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    matricula: { type: String, required: true },
    disponibilidades: [disponibilidadSchema],
    //Tienen que ir embeida TODO: hacerlas embeidas
    especialidades: [{ type: mongoose.Schema.Types.ObjectId, ref: "Especialidad" }],
    practicas: [{type: mongoose.Schema.Types.ObjectId, ref: "Practica"}]
});

medicoSchema.loadClass(Medico);
export const MedicoModel = mongoose.model("Medico", medicoSchema);