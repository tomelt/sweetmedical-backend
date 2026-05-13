import mongoose from "mongoose";
import Paciente from "../models/paciente.model.js";

const PacienteSchema = new mongoose.Schema({

    usuario:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuarios',
        required: true,
        unique: true
    },

    dni:{
        type: Number,
        required: true
    },

    nombre:{
        type: String,
        required: true,
        trim: true
    },

    apellido:{
        type: String,
        required: true,
        trim: true
    },

    obraSocial:{
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'ObraSocial'
    },

    plan:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Plan'
    }},
    {

    timestamps: true,
    collection: 'Paciente'

    });

PacienteSchema.loadClass(Paciente);

export const PacienteModel = mongoose.models.Paciente || mongoose.model('Paciente', PacienteSchema);