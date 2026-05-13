import mongoose from 'mongoose';
import Turno from '../../models/turno.model.js';
import { medicoSchema } from '../bdSchemas/medico.schema.js';
import { pacienteSchema } from './paciente.schema.js';
import { sedeSchema } from '../bdSchemas/sede.schema.js';
import { practicaSchema } from '../bdSchemas/practica.schema.js';
import { cambioEstadoTurnoSchema } from './cambioEstadoTurno.schema.js';

const turnoSchema = new mongoose.Schema({
  medico:    { medicoSchema },
  paciente:  { pacienteSchema },
  fechaHora: { type: Date, required: true },
  sede:      { sedeSchema },
  practica:  { practicaSchema },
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