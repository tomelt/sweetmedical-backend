import { PracticaRepository } from "../repositories/practica.repository.js";
import { MedicoService } from "./medico.service.js";
export class PracticaService {
    constructor(
        { practicaRepository = new PracticaRepository(), medicoService = new MedicoService() } = {}) {

        this.practicaRepository = practicaRepository;
        this.medicoService = medicoService
    }

    //TODO
    createPractica(medicoId,dataPractica){}
    getpracticas(medicoId){}
    getPractica(medicoId, practicaId){}
    updatePractica(medicoId, practicaId, dataPractica) {}
    deletePractica(medicoId,practicaId){}
}

/*
//TODO: VER QUE ES ESTOOOOO
export default class PracticaService {
  contructor({
    especialidadRepository = EspecialidadRepository.instance(),
    practicaRepository = PracticaRepository.instance(),
  } = {}) {
    this.especialidadRepository = especialidadRepository;
    this.practicaRepository = practicaRepository;
  }

  findByIdAndTipoPrestacion(prestacionId, tipoPrestacion) {
    if (tipoPrestacion === TipoPrestacion.ESPECIALIDAD)
      this.especialidadRepository.findById(prestacionId);
    if (tipoPrestacion === TipoPrestacion.PRACTICA)
      this.practicaRepository.findById(prestacionId);
  }

  findPracticaById(practicaId) {
    return this.practicaRepository.findById(practicaId);
  }
}
*/