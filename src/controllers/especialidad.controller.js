import { EspecialidadService } from "../services/especialidad.service.js";
// importar lo de zod
export class EspecialidadController {
    constructor({ especialidadService = new EspecialidadService() } = {}) {
        this.especialidadService = especialidadService;
    }

    //Post Especialidad
    createEspecialidad(req, res) {
        // TODO: crear el validador
        const dataEspecialidad = validateZod.validarEspecialidad(req.body);

        return this.especialidadService
            .createEspecialidad(req.params.id, dataEspecialidad)
            .then((especialidad) => res.status(201).json(especialidad));
    }

    //Get Especialidades
    getEspecialidades(req, res) {
        //TODO: no query xq no hay muchos campos y creo que no se tendria q repetir el nombre?? que compartan prácticas??
        return this.especialidadService
            .getEspecialidades(req.params.id)
            .then((especialidad) => res.status(200).json(especialidad));
    }

    //Get Especialidad
    getEspecialidad(req, res) {
        //TODO: query o por nombre?? getEspecialidadByName(req, res)??
        return this.especialidadService
            .getEspecialidad(req.params.id, req.params.idEspecialidad)
            .then((especialidad) => res.status(200).json(especialidad));
    }

    //Put o Patch Especialidad
    updateEspecialidad(req, res) {
        //Validar con zod si es put todo usar el mismo del post
        // Me ira mas con un patch de especialidad
        const dataEspecialidad = validateZod.validarEspecialidad(req.body); 
       
        return this.especialidadService
            .updateEspecialidad(req.params.id, req.params.idEspecialidad, dataEspecialidad)
            .then((especialidad) => res.status(200).json(especialidad));
    }

    //Delete Especialidad
    deleteEspecialidad(req, res) {
        return this.especialidadService
            .deleteEspecialidad(req.params.id, req.params.idEspecialidad)
            .then(() => res.status(204).json({}));
    }
}
