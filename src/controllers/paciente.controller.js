import validateZod from "../esquemas/validateZod.js";
import PacienteService from "../services/paciente.service.js";

export default class PacienteController {
    constructor({pacienteService = new PacienteService()} = {}) {
        this.pacienteService = pacienteService;
    }

    getPacientes(req, res, next) {
        return this.pacienteService.findAll()
            .then(pacientes => res.status(200).json(pacientes))
            .catch(next);
    }

    createPaciente(req, res, next) {
        return this.pacienteService.createPaciente(req.body)
            .then(paciente => res.status(201).json(paciente))
            .catch(next);
    }

    deletePaciente(req, res, next) {
        return this.pacienteService.deletePaciente(req.params.id)
            .then(() => res.sendStatus(204))
            .catch(next);
    }

    getPacienteById(req, res, next) {
        return this.pacienteService.getById(req.params.id)
            .then(paciente => res.status(200).json(paciente))
            .catch(next);
    }

    updatePaciente(req, res, next) {
        return this.pacienteService.update(req.params.id, req.body)
            .then(paciente => res.status(200).json(paciente))
            .catch(next);
    }

    getTurnosPaciente(req, res, next) {
        return this.pacienteService.getTurnosPaciente(req.params.id)
            .then(turnos => res.status(200).json(turnos))
            .catch(next);
    }
}