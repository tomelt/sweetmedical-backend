import mongoose from 'mongoose';

const turnoSchema = new mongoose.Schema({
    fechaYHora: { type: Date, required: true },
    costo: { type: Number, required: true },
    medico: { type: mongoose.Schema.Types.ObjectId, ref: 'Medico', required: true },
    practica: { type: mongoose.Schema.Types.ObjectId, ref: 'Practica', required: true },
    sede: { type: mongoose.Schema.Types.ObjectId, ref: 'Sede', required: true },
});

turnoSchema.methods.toTurnoDisponible = function() {
    return {
        fechaYHora: this.fechaYHora,
        costo: this.costo,
        medico: {
            id: this.medico.id,
            nombre: this.medico.nombre,
        },
        practica: {
            id: this.practica.id,
            nombre: this.practica.nombre,
            duracionMins: this.practica.duracionTurnoEnMins
        },
        sede: {
            id: this.sede.id,
            nombre: this.sede.nombre,
        },
    };
};

export const TurnoModel = mongoose.model('Turno', turnoSchema);