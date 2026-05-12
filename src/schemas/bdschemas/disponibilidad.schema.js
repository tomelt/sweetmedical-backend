import mongoose from "mongoose";
import Disponibilidad from "../../models/disponibilidadHoraria.model.js";
import Medico from "../../models/medico.model.js";

export const disponibilidadSchema = new mongoose.Schema({
  diaSemana: {
    type: String,
    enum: ["LUNES", "MARTES", "MIERCOLES", "JUEVES", "VIERNES", "SABADO", "DOMINGO"],
    required: true,
  },
  horaDesde: { type: String, required: true },
  horaHasta: { type: String, required: true },
  sede : { type: mongoose.Schema.Types.ObjectId, ref: "Sede" }
});

disponibilidadSchema.loadClass(Disponibilidad);
export const DisponibilidadModel = mongoose.model("Disponibilidad", disponibilidadSchema);