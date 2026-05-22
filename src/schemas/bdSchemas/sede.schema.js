import mongoose from "mongoose";
import Sede from "../../models/sede.model.js";

export const sedeSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    direccion: { type: String, required: true },
});

sedeSchema.loadClass(Sede);
export const SedeModel = mongoose.model("Sede", sedeSchema);