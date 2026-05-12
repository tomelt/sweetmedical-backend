import { EspecialidadNotFound } from "../errors/servicio.errores.js";
import EspecialidadRepository from "../repositories/especialidad.repository.js";
import PracticaService from "./practica.service.js";
export default class EspecialidadService {
    constructor({ especialidadRepository = new EspecialidadRepository(), practicaService= new PracticaService()} = {}) {
        this.especialidadRepository = especialidadRepository;
        this.practicaService = practicaService;
    }

    createEspecialidad(nuevaEspecialidad) {
        return this.existenLasPracticas(nuevaEspecialidad.practicas).then((existen) =>{
            if(!existen)
                throw new InvalidEspecialidadError(nuevaEspecialidad)

            return this.especialidadRepository.createEspecialidad(nuevaEspecialidad)
        })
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

 
    existenLasPracticas(practicas){
        if(!practicas || practicas.length === 0)
            return Promise.resolve(true)
        
        return this.practicaService.findPracticasByIds(practicas)
        .then(((practicasBd) => {
            return practicasBd.length === practicas.length
        }))
    }

    //todo: agregar practicassss
}