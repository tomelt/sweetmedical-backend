import mongoose from 'mongoose';
import { DisponibilidadHoraria } from "../../models/disponibilidadHoraria.model.js";
import { SedeModel } from "./sede.schema.js";

const disponibilidadSchema = new mongoose.Schema({
    diaSemana: { type: String, required: true },
    horaDesde: { type: String, required: true },
    horaHasta: { type: String, required: true },
    //todo: ver si traemos más campos de la sede
    sede: { type: mongoose.Schema.Types.ObjectId, ref: "Sede", required: true },
    eliminado: { type: Boolean, default: false }
})

disponibilidadSchema.loadClass(DisponibilidadHoraria);
export const DisponibilidadModel = mongoose.model('Disponibilidad', disponibilidadSchema);