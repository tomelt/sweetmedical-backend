import {TurnoModel} from "../schemas/bdSchemas/turno.schema.js";
import Turno from "../models/turno.model.js";
import Practica from "../models/practica.model.js";

export default class TurnoRepository {
    constructor() {
        this.turnoModel = TurnoModel;
    }

    toModel(doc) {
        if (!doc) return null;

        const practica = new Practica(
            doc.practica._id,
            doc.practica._id,
            doc.practica.nombre,
            doc.practica.duracionTurnoEnMins,
            doc.practica.costo
        );

        const historial = doc.historialEstados.map(h => ({
            fechaHoraCambio: h.fechaHoraIngreso,
            estadoTurno: h.estado,
            motivo: h.motivo
        }));

        return new Turno(
            doc._id,
            doc.medico,
            doc.paciente,
            doc.fechaYHora,
            doc.sede,
            practica,
            doc.estado,
            historial,
            doc.costoSinPlan,
            doc.costoConPlan
        );
    }

    findById(idTurno) {
        return this.turnoModel.findById(idTurno)
            .populate('paciente medico sede practica')
            .then(doc => this.toModel(doc));
    }

    findByPacienteId(pacienteId) {
        return this.turnoModel.find({
            paciente: pacienteId
        })
            .populate('paciente medico sede practica');
    }

    findByActivoAndSolapadoCon(turno) {
        const inicio = turno.getInicio();
        const fin = turno.getFin();

        return this.turnoModel.find({
            medico: turno.medico?._id ?? turno.medico,
            estado: { $in: ["RESERVADO", "CONFIRMADO"] }
        })
        .populate({ path: 'medico', select: 'practicas' })
        .then(docs => docs.filter(doc => {
            const practicaMedico = doc.medico.getPractica(doc.practica.toString());
            if (!practicaMedico) return false;
            const finDoc = new Date(doc.fechaYHora.getTime() + practicaMedico.getDuracionTurnoEnMins() * 60 * 1000);
            return inicio < finDoc && fin > doc.fechaYHora;
        }));
    }

    save(turno) {
        return this.turnoModel.findByIdAndUpdate(
            turno.id,
            {
                $set: {
                    estado: turno.estadoTurno,
                    fechaYHora: turno.fechaYHora,
                    historialEstados: turno.historialEstados.map(h => ({
                        fechaHoraIngreso: h.fechaHoraCambio,
                        estado: h.estadoTurno,
                        motivo: h.motivo
                    })),
                    costo: turno.costo
                }
            },
            {new: true}
        )
            .then(doc => {
                return doc.populate("medico paciente sede practica");
            })
            .then(doc => {
                return this.toModel(doc);
            });
    }


    create(turno) {
        const turnoData = {
            medico: turno.medico._id ?? turno.medico,
            paciente: turno.paciente._id ?? turno.paciente,
            sede: turno.sede._id ?? turno.sede,
            practica: turno.practica.practica ?? turno.practica._id ?? turno.practica,
            fechaYHora: turno.fechaYHora,
            estado: turno.estadoTurno,
            costoSinPlan: turno.costoSinPlan,
            costoConPlan: turno.costoConPlan,
        };

        if (turno.historialEstados?.length > 0) {
            turnoData.historialEstados = turno.historialEstados.map(h => ({
                fechaHoraIngreso: h.fechaHora,
                estado: h.estadoTurno,
                motivo: h.motivo
            }));
        }

        return this.turnoModel.create(turnoData)
            .then(t => t.populate("medico paciente sede practica"))
            .then(doc => this.toModel(doc));
    }

    findByMedicoId(medicoId) {
    return this.turnoModel.find({ medico: medicoId })
        .populate('paciente medico sede practica')
        .then(docs => docs.map(doc => this.toModel(doc)));
}
}