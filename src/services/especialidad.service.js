import { EspecialidadRepository } from "../repositories/especialidad.repository.js";
import { MedicoService } from "./medico.service.js";

export class EspecialidadService {
    constructor(
        { especialidadRepository = new EspecialidadRepository(), medicoService = new MedicoService() } = {}) {

        this.especialidadRepository = especialidadRepository;
        this.medicoService = medicoService
    }

    //Post
    createEspecialidad(medicoId, dataEspecialidad) {
        return this.medicoService.buscarMedicoById(medicoId)
            .then((medico) => {

            })
    }

    //Put
    updateEspecialidad(medicoId, especialidadId, dataEspecialidad) {
        return this.medicoService.buscarMedicoById(medicoId)
            .then((medico) => {

            })
    }

    //Delete
    deleteEspecialidad(medicoId, especialidadId) {
        return this.medicoService.buscarMedicoById(medicoId)
            .then((medico) => {

            })
    }


    //Get Es
    getEspecialidades(medicoId) {
        return this.medicoService.buscarMedicoById(medicoId)
            .then((medico) => {

            })
    }

    //Get E
    getEspecialidad(medicoId, especialidadId) {
        return this.medicoService.buscarMedicoById(medicoId)
            .then((medico) => {

            })
    }
}