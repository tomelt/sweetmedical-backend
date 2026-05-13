import mongoose from 'mongoose';
import Turno from '../../models/turno.model.js';
import { medicoSchema } from './medico.schema.js';
import { pacienteSchema } from './paciente.schema.js';
import { sedeSchema } from './sede.schema.js';
import { practicaSchema } from './practica.schema.js';
import { cambioEstadoTurnoSchema } from './cambioEstadoTurno.schema.js';

const turnoSchema = new mongoose.Schema({ 
  medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico', required: true },
  paciente: { type: mongoose.Schema.Types.ObjectId, ref: 'Paciente', required: true },
  sede: { type: mongoose.Schema.Types.ObjectId, ref: 'Sede', required: true },
  practica: { type: mongoose.Schema.Types.ObjectId, ref: 'Practica', required: true },
  fechaHora: { type: Date, required: true },
  estado: {
    type: String,
    enum: ["DISPONIBLE", "RESERVADO", "CONFIRMADO", "CANCELADO", "REALIZADO"],
    default: "DISPONIBLE",
  },
  costo: { type: Number },
  historialEstados: [cambioEstadoTurnoSchema],
}, { timestamps: true });

turnoSchema.loadClass(Turno);
export const TurnoModel = mongoose.model('Turno', turnoSchema);