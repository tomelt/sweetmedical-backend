import mongoose from "mongoose";

const especialidadSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    practicas: {
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Practica"
            }
        ],
        default: []
    }
});

export const EspecialidadModel = mongoose.model("Especialidad", especialidadSchema);
