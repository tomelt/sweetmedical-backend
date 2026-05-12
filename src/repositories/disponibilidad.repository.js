import { DisponibilidadModel } from "../schemas/bdSchemas/disponibilidad.schema.js";

export default class DisponibilidadRepository {
    constructor() {
        this.disponibilidadModel = DisponibilidadModel;
    }

    save(disponibilidad) {
        return this.disponibilidadModel.create(disponibilidad);
    }

    findByMedicoId(medicoId) {
        return this.disponibilidadModel.find({ medico: medicoId });
    }

    delete(id) {
        return this.disponibilidadModel.findByIdAndDelete(id);
    }

    findById(id) {
        return this.disponibilidadModel.findById(id);
    }

    update(id, disponibilidad) {
        return this.disponibilidadModel.findByIdAndUpdate(id, disponibilidad, { returnDocument: 'after' });
    }
}

/*
import { DisponibilidadHoraria } from "../models/disponibilidadHoraria.model.js";
import Sede from "../models/sede.model.js";

export class DisponibilidadRepository {
  constructor() {
    this.nextIdDisponibilidad = 1;
  }

  saveDisponibilidad(medico, dataDisponibilidad){
    const { diaSemana, horaDesde, horaHasta, sede } = dataDisponibilidad;
    const unaSede = new Sede(sede.id, sede.nombre, sede.direccion);

    const disponibilidad = new DisponibilidadHoraria(diaSemana, horaDesde, horaHasta, unaSede, this.nextIdDisponibilidad);
    medico.agregarDisponibilidad(disponibilidad);
    this.nextIdDisponibilidad++;

    return disponibilidad;
  }
}
*/