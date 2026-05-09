import { MedicoRepository } from "../repositories/medico.repository.js";
import { MedicoNotFound} from "../errors/medico.errores.js";
export class MedicoService {
  constructor({ medicoRepository = new MedicoRepository() } = {}) {
    this.medicoRepository = medicoRepository;
  }

  buscarMedicoById(medicoId){
   
    return this.medicoRepository.findMedicoById(medicoId).then((medico) => {
      if (!medico) {
        throw new MedicoNotFound(medicoId);
      }

      return medico;
    })
  }
}

