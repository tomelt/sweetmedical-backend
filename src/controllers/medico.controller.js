import MedicoService from "../services/medico.service.js"
import MedicoValidator from "../validators/medico.validator.js";
import ZodDisponibilidadValidator from "../validators/disponibilidad.validator.js";
import TurnoService from "../services/turno.service.js";

export default class MedicoController {
    constructor({ medicoService = new MedicoService(), turnoService = new TurnoService() } = {}) {
        this.medicoService = medicoService;
        this.medicoValidator = new MedicoValidator();
        this.disponibilidadValidator = new ZodDisponibilidadValidator();
        this.turnoService = turnoService;

    }
    //MEDICO ------------------------------------------------------------------------------------------------------------------------------
    createMedico(req, res, next) {
        const data = this.medicoValidator.validarMedico(req.body);
        return this.medicoService
            .create(data)
            .then((medico) => res.status(201).json(medico.toDto()))
            .catch(next);
    }

    deleteMedico(req, res, next) {
        return this.medicoService
            .delete(req.params.id)
            .then(() => res.status(204).send())
            .catch(next);
    }

    getMedicos(req, res, next) {
        const { usuarioId } = req.query;
        if (usuarioId) {
            return this.medicoService.getByUsuarioId(usuarioId)
                .then(medico => res.status(200).json(medico))
                .catch(next);
        }
        return this.medicoService.findAll()
            .then(medicos => res.status(200).json(medicos))
            .catch(next);
    }
    
    //DISPONIBILIDAD ------------------------------------------------------------------------------------------------------------------------
    createDisponibilidad(req, res, next) {
        return this.disponibilidadValidator.validarDisponibilidad(req.body)
            .then((data) => this.medicoService.createDisponibilidad(req.params.id, data))
            .then((disponibilidad) => res.status(201).json(disponibilidad.toDto()))
            .catch(next);
    }

    //Delete
    deleteDisponibilidad(req, res, next) {
        return this.medicoService
            .deleteDisponibilidad(req.params.id, req.params.idDisponibilidad)
            .then(() => res.status(204).send())
            .catch(next);
    }

    //Get
    findAll(req, res, next) {
        return this.medicoService
        .findAllDisponibilidades(req.params.id)
        .then((disponibilidades) => res.status(200).json(disponibilidades.map((d) => d.toDto())))
        .catch(next);
    }

    //Patch
    updateDisponibilidad(req, res, next) {
        return this.disponibilidadValidator.validarDisponibilidadUpdate(req.body)
        .then((data) => this.medicoService.updateDisponibilidad(req.params.id, req.params.idDisponibilidad, data))
        .then((disponibilidad) => res.status(200).json(disponibilidad.toDto()))
        .catch(next);
    }
    
    //SERVICIOS -----------------------------------------------------------------------------------------------------
    createEspecialidad(req, res, next) {
        const data = this.medicoValidator.validarEspecialidad(req.body);
        return this.medicoService.createEspecialidad(req.params.id, data)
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

    //PRACTICAS
    createPractica(req, res, next) {
        const data = this.medicoValidator.validarPractica(req.body);
        return this.medicoService.createPractica(req.params.id, req.body)
            .then((practica) => res.status(201).json(practica))
            .catch(next);
    }

    getPracticas(req, res, next) {
        return this.medicoService.getPracticas(req.params.id)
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

    getTurnosMedico(req, res, next) {
        return this.turnoService.getTurnosMedico(req.params.id)
            .then((turnos) => res.status(200).json(turnos.map((t) => t.toAgendaDto())))
            .catch(next);
}
}