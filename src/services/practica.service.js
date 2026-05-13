import { PracticaNotFound } from "../errors/servicio.errores.js";
import PracticaRepository from "../repositories/practica.repository.js";
export default class PracticaService {
  constructor({practicaRepository = new PracticaRepository()} = {}) {
      this.practicaRepository = practicaRepository;
  }

  createPractica(nuevaPractica) {
    return this.practicaRepository.createPractica(nuevaPractica)
  }

  findPracticas() {
    return this.practicaRepository.findPracticas()
  }

  findPractica(idPractica) {
    return this.practicaRepository.findPractica(idPractica)
    .then((practica) => {
        if (!practica)
          throw new PracticaNotFound(idPractica)

          return practica
      })
  }

  findPracticasByIds(ids){
     return this.practicaRepository.findPracticasByIds(ids)
  }

}