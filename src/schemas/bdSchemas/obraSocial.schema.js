import mongoose from 'mongoose';
import ObraSocial from '../../models/obraSocial.model.js'

const obraSocialSchema = new mongoose.Schema({
    nombre: { type: String, required: true, unique: true },
    planes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Plan' }],
});

obraSocialSchema.loadClass(ObraSocial)
export const ObraSocialModel = mongoose.model('ObraSocial', obraSocialSchema);