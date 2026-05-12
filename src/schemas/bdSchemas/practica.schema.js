import mongoose from "mongoose";

const practicaSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        unique: true,
        trim: true
    }
});

export const PracticaModel = mongoose.model("Practica", practicaSchema);