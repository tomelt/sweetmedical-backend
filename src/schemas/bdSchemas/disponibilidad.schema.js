import mongoose from "mongoose";
import Disponibilidad from "../../models/disponibilidadHoraria.model.js";
import Medico from "../../models/medico.model.js";

export const disponibilidadSchema = new mongoose.Schema({
  diaSemana: { type: String, required: true },
  horaDesde: { type: String, required: true },
  horaHasta: { type: String, required: true },
  sede : { type: mongoose.Schema.Types.ObjectId, ref: "Sede", required: true }
});

disponibilidadSchema.loadClass(Disponibilidad);
export const DisponibilidadModel = mongoose.model("Disponibilidad", disponibilidadSchema);