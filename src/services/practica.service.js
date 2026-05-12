import { PracticaRepository } from "../repositories/practica.repository.js";
import { MedicoService } from "./medico.service.js";
export class PracticaService {
  constructor(
    { practicaRepository = new PracticaRepository(), medicoService = new MedicoService() } = {}) {

    this.practicaRepository = practicaRepository;
    this.medicoService = medicoService
  }

  //Post
  createPractica(medicoId, dataPractica) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {
        return this.practicaRepository.savePractica(medico, dataPractica)
      })
  }

  //Put
  updatePractica(medicoId, practicaId, dataPractica) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {

      })
  }

  //Delete
  deletePractica(medicoId, practicaId) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {

      })
  }

  //Get Ps
  getpracticas(medicoId) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {

      })
  }

  //Get P
  getPractica(medicoId, practicaId) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {

      })
  }

}
