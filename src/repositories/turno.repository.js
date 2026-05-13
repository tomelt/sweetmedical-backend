import { TurnoModel } from "../schemas/bdschemas/turno.schema.js";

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
    return this.model.find({ paciente: pacienteId })
        .populate('paciente')
        .populate('medico')
        .populate('sede')
        .populate('practica');
}

findByMedico(medicoId) {
    return this.model.find({ medico: medicoId })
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
    return this.model.find(filter)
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
    return turno.save()
        .then(guardado => guardado.populate("medico paciente sede practica"));
  }

  create(turnoData) {
    return this.turnoModel.create(turnoData)
        .then(turno => turno.populate("medico paciente sede practica"));
  }
}