import {MedicoModel} from "../schemas/dbSchemas/medico.schema.js";
import mongoose from 'mongoose';

export class MedicoRepository {
  constructor() {
    this.model = MedicoModel;
  }

  findMedicoById(medicoId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        return this.model.findById(medicoId);
      });
    });
  }

  save(medico) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const medicoGuardado = new this.model(medico);
        return medicoGuardado.save();
      });
    });
  } 

  findByName(nombre) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        return this.model.findOne({ nombre });
      });
    });
  }

     
}
