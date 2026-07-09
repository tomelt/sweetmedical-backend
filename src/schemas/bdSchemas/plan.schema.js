import mongoose from 'mongoose';
import Plan from "../../models/plan.model.js";
import CoberturaPractica from "../../models/coberturaPractica.model.js";

const coberturaPracticaSchema = new mongoose.Schema({
    practica: { type: mongoose.Schema.Types.ObjectId, ref: 'Practica', required: true },
    nivelCobertura: { type: String, enum: ['TOTAL', 'PARCIAL', 'NO_CUBIERTA'], required: true },
    porcentajeCobertura: { type: Number, required: true, min: 0, max: 100 },
});

const planSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    obraSocial: { type: mongoose.Schema.Types.ObjectId, ref: 'ObraSocial', required: true },
    coberturas: [coberturaPracticaSchema],
}, { collection: 'Plan' });

planSchema.loadClass(Plan);
coberturaPracticaSchema.loadClass(CoberturaPractica);
export const PlanModel = mongoose.model('Plan', planSchema);