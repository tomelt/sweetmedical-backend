import MedicoService from "../services/medico.service.js"
import MedicoValidator from "../validators/medico.validator.js";
import ZodDisponibilidadValidator from "../validators/disponibilidad.validator.js";

export default class MedicoController {
    constructor({ medicoService = new MedicoService() } = {}) {
        this.medicoService = medicoService;
        this.medicoValidator = new MedicoValidator();
        this.disponibilidadValidator = new ZodDisponibilidadValidator();
    }
    //MEDICO ----------------------------------------------------------------------
    createMedico(req, res, next) {
        const data = this.medicoValidator.validarMedico(req.body);
        return this.medicoService
            .create(data)
            .then((medico) => res.status(201).json(medico))
            .catch(next);
    }

    deleteMedico(req, res, next) {
        return this.medicoService
            .delete(req.params.id)
            .then(() => res.status(204).send())
            .catch(next);
    }
    //DISPONIBILIDAD ---------------------------------------------------------------
    createDisponibilidadHoraria(req, res, next) {
        console.log("si entra")
        const data = this.disponibilidadValidator.validarDisponibilidad(req.body)
        return this.medicoService.createDisponibilidad(req.params.id, data)
            .then((disponibilidad) => res.status(201).json(disponibilidad.toDto()))
            .catch(next);
    }

    deleteDisponibilidadHoraria(req, res, next) {
        return this.medicoService
            .deleteDisponibilidad(req.params.id, req.params.idDisponibilidad)
            .then(() => res.status(204).send())
            .catch(next);
    }

    findAllDisponibilidadesHoraria(req, res, next) {
        return this.medicoService
            .findAllDisponibilidades(req.params.id)
            .then((disponibilidades) => res.status(200).json(disponibilidades.map((d) => d.toDto())))
            .catch(next);
    }

    updateDisponibilidadHoraria(req, res, next) {
        const data = this.disponibilidadValidator.validarDisponibilidadUpdate(req.body)
        return this.medicoService.updateDisponibilidad(req.params.id, req.params.idDisponibilidad, data)
            .then((disponibilidad) => res.status(200).json(disponibilidad.toDto()))
            .catch(next);
    }
    //SERVICIOS -----------------------------------------------------------------------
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
        const data = this.medicoValidator.validarModificacionPractica(req.body);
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