import mongoose from 'mongoose';
import Turno from '../../models/turno.model.js';
import {medicoSchema} from './medico.schema.js';
import {pacienteSchema} from './paciente.schema.js';
import {sedeSchema} from './sede.schema.js';
import {practicaSchema} from './practica.schema.js';
import {cambioEstadoTurnoSchema} from './cambioEstadoTurno.schema.js';

const turnoSchema = new mongoose.Schema({
    medico: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Medico",
        required: true,
    },
    paciente: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Paciente",
    },
    fechaHora: {
        type: Date,
        required: true,
    },
    sede: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sede",
        required: true,
    },
    practica: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Practica",
        required: true,
    },
    estado: {
        type: String,
        enum: ["RESERVADO", "CONFIRMADO", "CANCELADO", "REALIZADO"],
        default: "RESERVADO",
    },
    costo: {
        type: Number
    },
    historialEstados: [cambioEstadoTurnoSchema],
}, {timestamps: true});

//permite pushear el estado reservado cuando se crea
turnoSchema.pre('save', function (next) {
    if (this.isNew) {
        this.historialEstados.push(new CambioEstadoTurno(this.fechaHora, this.estadoTurno, this.usuario, this.motivo));
    }
    next();
})

turnoSchema.loadClass(Turno);
export const TurnoModel = mongoose.model('Turno', turnoSchema);