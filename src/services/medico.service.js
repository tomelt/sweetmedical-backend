import MedicoRepository from "../repositories/medico.repository.js";
import { MedicoNotFound } from "../errors/medico.errores.js";
import EspecialidadService from "./especialidad.service.js";
import PracticaService from "./practica.service.js";
import { EspecialidadNotFound, PracticaNotFound } from "../errors/servicio.errores.js";
export default class MedicoService {
    constructor({
        medicoRepository = new MedicoRepository(),
        especialidadService = new EspecialidadService(),
        practicaService = new PracticaService }
        = {}) {
        this.medicoRepository = medicoRepository;
        this.especialidadService = especialidadService;
        this.practicaService = practicaService;
    }
    //MEDICO ---------------------------------------------------------------------------
    create(medicoData) {
        return this.medicoRepository.create(medicoData)
    }

    //Delete
    delete(medicoId) {
        return this.medicoRepository.findMedicoById(medicoId)
            .then((medico) => {
                if (!medico)
                    throw new MedicoNotFound(medicoId)

                return this.medicoRepository.delete(medicoId)
            })

    }

    //SERVICIOS ------------------------------------------------------------------------
    createEspecialidad(medicoId, especialidadId) {
        return this.medicoRepository.findMedicoById(medicoId)
            .then((medico) => {
                if (!medico)
                    throw new MedicoNotFound(medicoId)

                return this.especialidadService.findEspecialidad(especialidadId)
                    .then((especialidad) => {
                        return this.medicoRepository.addEspecialidad(medicoId, especialidad)
                    })
            })
    }

    getEspecialidades(medicoId) {
        return this.medicoRepository.findMedicoById(medicoId)
            .then((medico) => {
                if (!medico)
                    throw new MedicoNotFound(medicoId)

                return medico.especialidades;
            })
    }

    getEspecialidad(medicoId, especialidadId) {
        return this.medicoRepository.findMedicoById(medicoId)
            .then((medico) => {
                if (!medico)
                    throw new MedicoNotFound(medicoId)
                
                const especialidad = medico.especialidades.find(e => e._id.toString() === especialidadId )
                if (!especialidad)
                    throw new EspecialidadNotFound(especialidadId)
                
                return especialidad
            })
    }

    deleteEspecialidad(medicoId, especialidadId) {
        return this.medicoRepository.findMedicoById(medicoId)
            .then((medico) => {
                if (!medico)
                    throw new MedicoNotFound(medicoId)
                    
                return this.medicoRepository.deleteEspecialidad(medicoId, especialidadId)
                 .then((med) => {
                    if (!med)
                        throw new EspecialidadNotFound()
                    return med
                 })
        
            })
    }

    createPractica(medicoId, practicaId) {
        return this.medicoRepository.findMedicoById(medicoId)
            .then((medico) => {
                if (!medico)
                    throw new MedicoNotFound(medicoId)
                
                return this.practicaService.findPractica(practicaId)
                    .then(() => {
                        return this.medicoRepository.addPractica(medicoId, practicaId)
                    })
            })
    }

    getPracticas(medicoId) {
        return this.medicoRepository.findMedicoById(medicoId)
            .then((medico) => {
                if (!medico)
                    throw new MedicoNotFound(medicoId)

                return this.medicoRepository.getPracticas(medicoId)
            })
    }

    getPractica(medicoId, practicaId) {
        return this.medicoRepository.findMedicoById(medicoId)
            .then((medico) => {
                if (!medico)
                    throw new MedicoNotFound(medicoId)

                return this.medicoRepository.getPractica(medicoId, practicaId)
            })
    }

    updatePractica(medicoId, practicaId, nuevaPractica) {
        return this.getPractica(mediocoId, practicaId)
        .then((practica) => {
            if(!practica)
                throw new PracticaNotFound(practicaId)
            
            return this.medicoRepository.updatePractica(medicoId, practicaId, nuevaPractica)
        })

    }

    deletePractica(medicoId, practicaId) {
        return this.medicoRepository.findMedicoById(medicoId)
            .then((medico) => {
                if (!medico)
                    throw new MedicoNotFound(medicoId)

                return this.medicoRepository.deletePractica(medicoId, practicaId)
            })
    }

}