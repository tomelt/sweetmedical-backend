import { TurnoModel } from "../schemas/bdSchemas/turno.schema.js";

export default class TurnoRepository {
  constructor() {
    this.turnoModel = TurnoModel;
  }

  findById(idTurno){
    return this.turnoModel.findById(idTurno)
        .populate('paciente')
        .populate('medico')
        .populate('sede')
        .populate('practica');
  }

findByPacienteId(pacienteId) {
    return this.turnoModel.find({ paciente: pacienteId })
        .populate('paciente')
        .populate('medico')
        .populate('sede')
        .populate('practica');
}

findByMedico(medicoId) {
    return this.turnoModel.find({ medico: medicoId })
        .populate('paciente')
        .populate('medico')
        .populate('sede')
        .populate('practica');
}

update(id, data) {
    return this.turnoModel.findByIdAndUpdate(
    id,
    { $set: data },
      {
          new: true,
          runValidators: true
        }
    );
}

findByFilter(filter) {
    return this.turnoModel.find(filter)
        .populate(["medico", "paciente", "sede", "practica"]);
}

  findByActivoAndMedicoAndFechaBetween(medicoId, fechaDesde, fechaHasta) {
    return this.turnoModel.find({
      medico: medicoId,
      fechaHora: {$gte: fechaDesde, $lte: fechaHasta},
      estado: {$in: ["RESERVADO", "CONFIRMADO"]},
    })
        .populate("medico paciente sede practica");
  }

  findByActivoAndSolapadoCon(turno) {
    return this.turnoModel.find({
      medico: turno.medico?._id ?? turno.medico,
      estado: { $in: ["RESERVADO", "CONFIRMADO"] },
    })
        .populate("practica")
        .then(docs => docs.filter(doc => turno.solapadoCon(doc)));
  }

  save(turno) {
    return this.turnoModel.save()
        .then(guardado => guardado.populate("medico paciente sede practica"));
  }

create(turno) {
    const turnoData = {
        medico: turno.medico._id ?? turno.medico,
        paciente: turno.paciente._id ?? turno.paciente,
        sede: turno.sede._id ?? turno.sede,
        practica: turno.practica.id ?? turno.practica,
        fechaHora: turno.fechaYHora,
        estado: turno.estadoTurno,
        costo: turno.costo,
    };

    if (turno.historialEstados?.length > 0) {
        turnoData.historialEstados = turno.historialEstados.map(h => ({
            fechaHoraIngreso: h.fechaHora,
            estado: h.estado,
            motivo: h.motivo
        }));
    }

    return this.turnoModel.create(turnoData)
        .then(t => t.populate("medico paciente sede practica"));
}

/*
  create(turnoData) {
    return this.turnoModel.create(turnoData)
        .then(turno => turno.populate("medico paciente sede practica"));
  }
        */
}