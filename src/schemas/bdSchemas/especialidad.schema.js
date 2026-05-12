import mongoose from "mongoose";

const especialidadSchema = new mongoose.Schema({
    nombre: { 
        type: String, 
        required: true,
        unique: true,
        trim: true },
});

export const EspecialidadModel = mongoose.model("Especialidad", especialidadSchema);
