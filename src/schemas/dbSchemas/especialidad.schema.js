import mongoose from 'mongoose';
import Especialidad from '../../models/especialidad.model.js';

const especialidadesSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    practicas: [{ type: mongoose.Schema.Types.ObjectId, ref: "Practica" }],
    eliminado: { type: Boolean, default: false }
})

especialidadesSchema.loadClass(Especialidad);
export const EspecialidadModel = mongoose.model('Especialidad', especialidadesSchema);