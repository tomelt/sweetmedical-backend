import mongoose from "mongoose";
import Paciente from "../models/paciente.model.js";

const PacienteSchema = new mongoose.Schema({

    usuario:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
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
        type: String,
        required: true,
        trim: true
    },

    plan:{
        type: String,
        required: true,
        trim: true
    }},
    {

    timestamps: true,
    collection: 'Paciente'

    });

PacienteSchema.loadClass(Paciente);

export const PacienteModel = mongoose.models.Paciente || mongoose.model('Paciente', PacienteSchema);