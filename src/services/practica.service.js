import { PracticaAlreadyExists, PracticaNotFound, PracticasNotFound } from "../errors/servicio.errores.js";
import PracticaRepository from "../repositories/practica.repository.js";
export default class PracticaService {
  constructor({ practicaRepository = new PracticaRepository() } = {}) {
    this.practicaRepository = practicaRepository;
  }

  createPractica(nuevaPractica) {
    return this.practicaRepository
      .findPracticaByNombreOrCodigo(nuevaPractica.nombre, nuevaPractica.codigo)
      .then((practicaExistente) => {
        if (practicaExistente) {
          throw new PracticaAlreadyExists(nuevaPractica.nombre, nuevaPractica.codigo);
        }
        return this.practicaRepository.createPractica(nuevaPractica);
      });
  }

  findPracticas() {
    return this.practicaRepository.findPracticas()
      .then((practicas) => {
        if (!practicas || practicas.length === 0) {
          throw new PracticasNotFound();
        }
        return practicas;
      });
  }

  findPractica(idPractica) {
    return this.practicaRepository.findPractica(idPractica)
      .then((practica) => {
        if (!practica)
          throw new PracticaNotFound(idPractica)

        return practica
      })
  }

  findPracticasByIds(ids) {
    return this.practicaRepository.findPracticasByIds(ids)
      .then((practicas) => {
        if (!practicas || practicas.length === 0) {
          throw new PracticasNotFound();
        }
        return practicas;
      })

  }

}