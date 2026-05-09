import { EspecialidadService } from "../services/especialidad.service.js";

export class EspecialidadController {
    constructor({ especialidadService = new EspecialidadService() } = {}) {
        this.especialidadService = especialidadService;
    }

    //TODO
    getEspecialidades(req, res){}
    createEspecialidad(req, res){}
    updateEspecialidad(req, res){}
    deleteEspecialidad(req, res){}
    getEspecialidad(req, res){}
}
