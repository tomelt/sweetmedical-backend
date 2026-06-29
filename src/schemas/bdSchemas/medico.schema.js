import mongoose from "mongoose";
import Medico from "../../models/medico.model.js";
import { disponibilidadSchema } from "../bdSchemas/disponibilidad.schema.js";
import { number } from "zod";
import Paciente from "../../models/paciente.model.js";


export const medicoSchema = new mongoose.Schema({

    usuario: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true },

    nombre: {
        type: String,
        required: true
    },

    matricula: {
        type: String,
        required: true
    },

    disponibilidades: {
        type: [disponibilidadSchema],
        default: []
    },

    especialidades: {
        type: [{
            especialidad: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Especialidad",
                required: true
            },
            eliminado: { type: Boolean, default: false }
        }],
        default: []
    },

    practicas: {
        type: [{
            practica: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Practica",
                required: true
            },
            especialidad: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Especialidad",
                required: true
            },
            nombre: { type: String, required: true },       
            codigo: { type: Number, required: true },      
            duracionTurnoEnMins: { type: Number, required: true },
            costo: { type: Number, required: true },
            eliminado: { type: Boolean, default: false }
        }],
        default: []
    },

    eliminado: {
        type: Boolean,
        default: false
    }
});

medicoSchema.loadClass(Medico);
export const MedicoModel = mongoose.model("Medico", medicoSchema);