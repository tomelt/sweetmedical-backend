import EspecialidadService from "../services/especialidad.service.js";
import ServiciosValidador from "../validators/servicios.validator.js";

export default class EspecialidadController {
    constructor({ especialidadService = new EspecialidadService() } = {}) {
        this.especialidadService = especialidadService;
        this.serviciosValidador = new ServiciosValidador();
    }

    /* NOMBRE + [PRACTICAS: ID]*/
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

    // ID
    postNuevaPractica(req, res, next){
        const dataPractica = this.serviciosValidador.validarNuevaPractica(req.body);
        return this.especialidadService
        .postNuevaPractica(req.params.id, dataPractica)
        .then((especialidad) => res.status(200).json(especialidad))
        .catch(next);
    }
}   