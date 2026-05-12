import EspecialidadService from "../services/especialidad.service.js";
import ServiciosValidador from "../validators/servicios.validator.js";
export default class EspecialidadController {
    constructor({ especialidadService = new EspecialidadService() } = {}) {
        this.especialidadService = especialidadService;
        this.serviciosValidador = new ServiciosValidador();
    }
    /*
    En la bd voy a guardar una lista de especialidades para estandarizar
    {
    nombre:
    id: 
    }
    */
    createEspecialidad(req, res, next){
        const dataEspecialidad = this.serviciosValidador.validarEspecialidad(req.body);
        return this.especialidadService
            .createEspecialidad(dataEspecialidad)
            .then((especialidad) => res.status(201).json(especialidad))
            .catch(next)
    }

    getEspecialidades(req, res, next){
          return this.especialidadService
            .findEspecialidades()
            .then((especialidades) => res.status(200).json(especialidades))
            .catch(next);
    }

    getEspecialidad(req, res, next){
            return this.especialidadService
            .findEspecialidad(req.params.id)
            .then((especialidad) => res.status(200).json(especialidad))
            .catch(next);
    }
}   
    

/*
    //Post 
    createEspecialidad(req, res) {
        const dataEspecialidad = validateZod.validarEspecialidad(req.body);
        return this.especialidadService
            .createEspecialidad(req.params.id, dataEspecialidad)
            .then((especialidad) => res.status(201).json(especialidad))
            .catch(next);
    }
     
    //Delete 
    deleteEspecialidad(req, res) {
        return this.especialidadService
            .deleteEspecialidad(req.params.id, req.params.idEspecialidad)
            .then(() => res.status(204).json({}))
            .catch(next);
    }
    //Get Es
    getEspecialidades(req, res) {
        //TODO: no query xq no hay muchos campos y creo que no se tendria q repetir el nombre?? que compartan prácticas??
        return this.especialidadService
            .getEspecialidades(req.params.id)
            .then((especialidad) => res.status(200).json(especialidad))
            .catch(next);
    }

    //Get E
    getEspecialidad(req, res) {
        return this.especialidadService
            .getEspecialidad(req.params.id, req.params.idEspecialidad)
            .then((especialidad) => res.status(200).json(especialidad))
            .catch(next);
    }

    //Patch Especialidad
    updateEspecialidad(req, res) {
        const dataEspecialidad = validateZod.validarEspecialidadUpdate(req.body);

        return this.especialidadService
            .updateEspecialidad(req.params.idEspecialidad, dataEspecialidad)
            .then((especialidad) => res.status(200).json(especialidad))
            .catch(next);
    }
    */