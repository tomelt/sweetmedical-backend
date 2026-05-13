import mongoose from "mongoose";
import CambioEstadoTurno from "../../models/cambioEstadoTurno.model.js";

export const cambioEstadoTurnoSchema = new mongoose.Schema({
  fechaHoraIngreso: { type: Date, default: Date.now },
  estado:           { type: String, required: true },
  motivo:           { type: String }
}, { _id: false });

cambioEstadoTurnoSchema.loadClass(CambioEstadoTurno);
export const CambioEstadoTurnoModel = mongoose.model("CambioEstadoTurnoModel", cambioEstadoTurnoSchema);
