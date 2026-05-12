import { EspecialidadNotFound } from "../errors/servicio.errores.js";
import EspecialidadRepository from "../repositories/especialidad.repository.js";

export default class EspecialidadService {
    constructor({ especialidadRepository = new EspecialidadRepository() } = {}) {
        this.especialidadRepository = especialidadRepository;
    }

    createEspecialidad(nuevaEspecialidad) {
        return this.especialidadRepository.createEspecialidad(nuevaEspecialidad)
        /*    
        .then((especialidad) => {
                return especialidad
            })
        */
    }

    findEspecialidades() {
        return this.especialidadRepository.findEspecialidades()
        /*   
        .then((especialidades) => {
                return especialidades
            })
        */
    }

    findEspecialidad(idEspecialidad) {
        return this.especialidadRepository.findEspecialidad(idEspecialidad)
            .then((especialidad) => {
                if (!especialidad)
                    throw new EspecialidadNotFound(idEspecialidad)
                
                return especialidad
            })
    }
}