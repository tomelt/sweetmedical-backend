import mongoose from 'mongoose';
import Turno from '../../models/turno.model.js';
import { cambioEstadoTurnoSchema } from './cambioEstadoTurno.schema.js';

const turnoSchema = new mongoose.Schema({ 
  medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico', required: true },
  paciente: { type: mongoose.Schema.Types.ObjectId, ref: 'Paciente', required: true },
  sede: { type: mongoose.Schema.Types.ObjectId, ref: 'Sede', required: true },
  practica: { type: mongoose.Schema.Types.ObjectId, ref: 'Practica', required: true },
  fechaYHora: { type: Date, required: true },
  estado: {
    type: String,
    enum: ["DISPONIBLE", "RESERVADO", "CONFIRMADO", "CANCELADO", "REALIZADO"],
    default: "DISPONIBLE",
  },
  costoSinPlan: { type: Number },
  costoConPlan: { type: Number },
  historialEstados: [cambioEstadoTurnoSchema],
}, { timestamps: true });

turnoSchema.loadClass(Turno);
export const TurnoModel = mongoose.model('Turno', turnoSchema);