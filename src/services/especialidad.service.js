import { EspecialidadRepository } from "../repositories/especialidad.repository.js";
import { MedicoService } from "./medico.service.js";

export class EspecialidadService {
    constructor(
        { especialidadRepository = new EspecialidadRepository(), medicoService = new MedicoService() } = {}) {

        this.especialidadRepository = especialidadRepository;
        this.medicoService = medicoService
    }

    //TODO
    createEspecialidad(medicoId,dataEspecialidad){}
    getEspecialidades(medicoId){}
    getEspecialidad(medicoId, especialidadId){}
    updateEspecialidad(medicoId, especialidadId, dataEspecialidad) {}
    deleteEspecialidad(medicoId,especialidadId){}
}