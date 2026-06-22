import { EspecialidadNotFound, InvalidEspecialidadError } from "../errors/servicio.errores.js";
import EspecialidadRepository from "../repositories/especialidad.repository.js";
import PracticaService from "./practica.service.js";
export default class EspecialidadService {
    constructor({ especialidadRepository = new EspecialidadRepository(), practicaService = new PracticaService() } = {}) {
        this.especialidadRepository = especialidadRepository;
        this.practicaService = practicaService;
    }

    createEspecialidad(nuevaEspecialidad) {
        return this.existenLasPracticas(nuevaEspecialidad.practicas).then((existen) => {
            if (!existen)
                throw new InvalidEspecialidadError(nuevaEspecialidad)

            return this.especialidadRepository.createEspecialidad(nuevaEspecialidad)
        })
    }

    findEspecialidades() {
        return this.especialidadRepository.findEspecialidades()
    }

    findEspecialidad(idEspecialidad) {
        return this.especialidadRepository.findEspecialidad(idEspecialidad)
            .then((especialidad) => {
                if (!especialidad)
                    throw new EspecialidadNotFound(idEspecialidad)

                return especialidad
            })
    }

    existenLasPracticas(practicas) {
        if (!practicas || practicas.length === 0)
            return Promise.resolve(true)

        const ids = practicas.map(p => p._id);
        return this.practicaService.findPracticasByIds(ids)
            .then(((practicasBd) => {
                return practicasBd.length === practicas.length
            }))
    }

    postNuevaPractica(idEspecialidad, dataPractica) {
        return  this.findEspecialidad(idEspecialidad)
        .then((especialidad) =>{
            if (!especialidad)
                throw new EspecialidadNotFound(idEspecialidad)

            return this.practicaService.findPractica(dataPractica._id)
            .then(() => {
                return this.especialidadRepository.agregarPractica(idEspecialidad, dataPractica._id)
             })
         }) 
    }
}