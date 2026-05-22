import mongoose from "mongoose";
import Paciente from "../../models/paciente.model.js";

export const pacienteSchema = new mongoose.Schema({
  usuario:    { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true },
  dni:        { type: String, required: true, unique: true },
  nombre:     { type: String, required: true },
  apellido:   { type: String, required: true },
  obraSocial: { type: String, required: true },
  plan:       { type: String, required: true },
  /*
  obraSocial: { type: mongoose.Schema.Types.ObjectId, ref: "ObraSocial" },
  plan:       { type: mongoose.Schema.Types.ObjectId, ref: "Plan" },
  */
});

pacienteSchema.loadClass(Paciente);
export const PacienteModel = mongoose.model("Paciente", pacienteSchema);