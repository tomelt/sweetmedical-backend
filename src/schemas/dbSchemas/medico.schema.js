import mongoose from 'mongoose';
import Medico from '../../models/medico.model.js';

const medicoSchema = new mongoose.Schema({
    matricula: { type: String, required: true },
    nombre: { type: String, required: true },
    especialidades: [{ type: mongoose.Schema.Types.ObjectId, ref: "Especialidad" }],
    disponibilidades: [{ type: mongoose.Schema.Types.ObjectId, ref: "Disponibilidad"}]
});

/*
    //ESTO ES PARA EL SOFT DELETE
    eliminado: {
        type: Boolean,
        default: false
    }
},{
    timestamps: true,
    //versionKey: false,
    collection: 'alojamientos'
});
*/
medicoSchema.loadClass(Medico);
export const MedicoModel = mongoose.model('Medico', medicoSchema);