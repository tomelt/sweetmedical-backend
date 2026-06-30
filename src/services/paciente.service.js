import {PacienteRepository} from "../repositories/paciente.repository.js";
import {UsuarioRepository} from "../repositories/usuario.repository.js";
import {DatabaseError} from "../errors/mongoose.errors.js";
import {UsuarioNotFound} from "../errors/usuario.errors.js";
import {PacienteError, PacienteNotFound} from "../errors/paciente.errors.js";
import TurnoRepository from "../repositories/turno.repository.js";

export default class PacienteService {
    constructor({
                    pacienteRepository = new PacienteRepository(),
                    usuarioRepository = new UsuarioRepository(),
                    turnoService = new TurnoRepository()
                } = {}) {
        this.pacienteRepository = pacienteRepository;
        this.usuarioRepository = usuarioRepository;
        this.turnoRepository = turnoService;
    }

    getByUsuarioId(usuarioId) {
    return this.pacienteRepository.findByUsuarioId(usuarioId)
        .then(paciente => {
            if (!paciente) throw new PacienteNotFound(usuarioId);
            return paciente;
        });
    }

    findAll() {
        return this.pacienteRepository
            .findAll()
            .catch(error => {
                throw new DatabaseError(
                    "Error obteniendo pacientes",
                    error
                );
            });
    }

    createPaciente(data) {
        return this.usuarioRepository
            .findById(data.usuario)
            .then(usuario => {
                if (!usuario) {
                    throw new UsuarioNotFound(data.usuario);
                }
                return this.pacienteRepository.create(data);
            })
            .catch(error => {
                if (error.code === 11000) { // código de duplicate key en MongoDB
                    throw new PacienteError(400, "Este usuario ya tiene un paciente asociado");
                }
                throw new DatabaseError("Error creando paciente", error);
            });
    }

    deletePaciente(id) {
        return this.pacienteRepository
            .delete(id)
            .then(paciente => {
                if (!paciente) {
                    throw new PacienteNotFound(id);
                }
                return paciente;
            })
            .catch(error => {
                if (error instanceof PacienteNotFound) {
                    throw error;
                }
                throw new DatabaseError(
                    "Error eliminando paciente",
                    error
                );
            });
    }

    getById(id) {
        return this.pacienteRepository
            .findById(id)
            .then(paciente => {

                if (!paciente) {
                    throw new PacienteNotFound(id);
                }

                return paciente;
            })
            .catch(error => {

                if (error instanceof PacienteNotFound) {
                    throw error;
                }

                throw new DatabaseError(
                    "Error obteniendo paciente",
                    error
                );
            });
    }

    update(id, body) {
        return this.pacienteRepository
            .update(id, body)
            .then(paciente => {

                if (!paciente) {
                    throw new PacienteNotFound(id);
                }

                return paciente;
            })

            .catch(error => {

                if (error instanceof PacienteNotFound) {
                    throw error;
                }

                throw new DatabaseError(
                    "Error actualizando paciente",
                    error
                );
            });
    }

    getTurnosPaciente(usuarioId) {
        return this.getByUsuarioId(usuarioId)
            .then(paciente => this.turnoRepository.findByPacienteId(paciente._id))
            .catch(error => {
                if (error instanceof PacienteNotFound) throw error;
                throw new DatabaseError("Error obteniendo turnos del paciente", error);
            });
    }

}