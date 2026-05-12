import MedicoService from "../services/medico.service.js"
import medicoValidator from "../validators/medico.validator.js";

export default class MedicoController {
    constructor({ medicoService = new MedicoService() } = {}) {
        this.medicoService = medicoService;
    }
    //MEDICO ----------------------------------------------------------------------
    create(req, res, next) {
        const data = medicoValidator.validarMedico(req.body);
        return this.medicoService
            .create(data)
            .then((medico) => res.status(201).json(medico))
            .catch(next);
    }

    delete(req, res, next) {
        return this.medicoService
            .delete(req.params.id)
            .then(() => res.status(204).send())
            .catch(next);
    }

    //SERVICIOS -------------------------------------------------------------
    createEspecialidad(req, res, next) {
        return this.medicoService.createEspecialidad(req.params.id, req.body)
            .then((especialidad) => res.status(201).json(especialidad))
            .catch(next);
    }

    getEspecialidades(req, res, next) {
        return this.medicoService.getEspecialidades(req.params.id)
            .then((especialidades) => res.status(200).json(especialidades))
            .catch(next);
    }

    getEspecialidad(req, res, next) {
        return this.medicoService.getEspecialidad(req.params.id, req.params.idEspecialidad)
            .then((especialidad) => res.status(200).json(especialidad))
            .catch(next);
    }

    deleteEspecialidad(req, res, next) {
        return this.medicoService.deleteEspecialidad(req.params.id, req.params.idEspecialidad)
            .then(() => res.status(204).send())
            .catch(next);
    }

    createPractica(req, res, next) {
        return this.medicoService.createPractica(req.params.id, req.body)
            .then((practica) => res.status(201).json(practica))
            .catch(next);
    }

    getPracticas(req, res, next) {
        return this.medicoService.getpracticas(req.params.id)
            .then((practicas) => res.status(200).json(practicas))
            .catch(next);
    }

    getPractica(req, res, next) {
        return this.medicoService.getPractica(req.params.id, req.params.idPractica)
            .then((practica) => res.status(200).json(practica))
            .catch(next);
    }

    updatePractica(req, res, next) {
        const data = medicoValidator.validarModificacionPractica(req.body);
        return this.medicoService.updatePractica(req.params.id, req.params.idPractica, data)
            .then((practica) => res.status(200).json(practica))
            .catch(next);
    }

    deletePractica(req, res, next) {
        return this.medicoService.deletePractica(req.params.id, req.params.idPractica)
            .then(() => res.status(204).send())
            .catch(next);
    }
}