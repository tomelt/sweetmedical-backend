import Turno from "../models/turno.model.js";
import EstadoTurno from "../models/estadoTurno.model.js";
import { TurnoNotFound } from "../errors/turno.errors.js";
import { TurnoModel } from "../schemas/bdschemas/turno.schema.js";

export default class TurnoRepository{
  constructor(){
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
      medico:    medicoId,
      fechaHora: { $gte: fechaDesde, $lte: fechaHasta },
      estado:    { $in: ["RESERVADO", "CONFIRMADO"] },
    }).populate("paciente sede practica");
  }

  findByActivoAndSolapadoCon(turno) {
    return this.turnoModel.find({
      medico:    turno.medico?._id ?? turno.medico,
      fechaHora: turno.fechaHora,
      estado:    { $in: ["RESERVADO", "CONFIRMADO"] },
    });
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










/* export default class TurnoRepository {
  //como yo lo implementaria
  constructor(turnosIniciales = []) {
    this.turnos = [...turnosIniciales];
    this.nextId = turnosIniciales.length > 0
        ? Math.max(...turnosIniciales.map(t => t.id)) + 1
        : 1;
  }


  //Como yo lo implementaria
  findById(id) {
    const turno = this.turnos.find((t) => t.id === id);
    if (!turno) return Promise.reject(new TurnoNotFound(id));
    return Promise.resolve(turno);
  }

  //Como yo lo implementaria
  findByActivoAndMedicoAndFechaBetween(medico, fechaDesde, fechaHasta) {
    const turnos = this.turnos.filter(
      (t) =>
        t.atendidoPor(medico) &&
        t.estaEntre(fechaDesde, fechaHasta) &&
        (t.estadoTurno === EstadoTurno.CONFIRMADO ||
        t.estadoTurno === EstadoTurno.RESERVADO),
    );
    return Promise.resolve(turnos);
  }
  

  //Como yo lo haria
  findByActivoAndSolapadoCon(turno) {
    const turnos = this.turnos.filter(reservado => {
      return reservado.activo() && turno.solapadoCon(reservado);
    });
    return Promise.resolve(turnos);
  }
 

  //Como yo lo implementaria
  save(turno) {
    if (turno.getId() != null) {
      const index = this.turnos.findIndex((t) => t.id === turno.getId());
      if (index === -1) return Promise.reject(new TurnoNotFound(turno.getId()));

      this.turnos[index] = turno;
      return Promise.resolve(turno);
    }

    const turnoNuevo = new Turno(
      this.nextId,
      turno.getMedico(),
      turno.getPaciente(),
      turno.getFecha(),
      turno.getSede(),
      turno.getPractica(),
      turno.estadoTurno,
      turno.historialEstados,
      turno.getCosto(),
    );
    this.turnos.push(turnoNuevo);
    this.nextId++;
    return Promise.resolve(turnoNuevo);
  }
  
} */
