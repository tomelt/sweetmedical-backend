import mongoose from "mongoose";
import Medico from "../../models/medico.model.js";
import { number } from "zod";

export const medicoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    matricula: { type: String, required: true },
    disponibilidades: {
        type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Disponibilidad" }],
        default: []
    }
    ,
    especialidades: {
        type: [ {
            _id: mongoose.Schema.Types.ObjectId,
            nombre: String,
            eliminado: {
                type: Boolean,
                default: false
            }
        } ],
        default: []
    },
    practicas: {
       type: [{
        _id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Practica"
        },
        nombre: { type: String, required: true },
        duracionTurnoEnMins: { type: Number, required: true },
        costo: { type: Number, required: true },
        codigo: { type: Number, required: true },
        eliminado: {
                type: Boolean,
                default: false
            }
        }]
    },
    eliminado: {
        type: Boolean,
        default: false
    }
});

medicoSchema.loadClass(Medico);
export const MedicoModel = mongoose.model("Medico", medicoSchema);