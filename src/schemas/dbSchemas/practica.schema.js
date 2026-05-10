import mongoose from 'mongoose';
import Practica from '../../models/practica.model.js';

const practicasSchema = new mongoose.Schema({
    codigo : { type: String, required: true },
    nombre : { type: String, required: true },
    duracionTurnoEnMins : { type: Number, required: true },
    costo : { type: Number, required: true },
    eliminado: { type: Boolean, default: false}
})

practicasSchema.loadClass(Practica);
export const PracticasModel = mongoose.model('Practicas', practicasSchema);