import {PacienteRepository} from "../repositories/paciente.repository.js";
import {UsuarioRepository} from "../repositories/usuario.repository.js";
import {DatabaseError} from "../errors/mongoose.errors.js";
import {UsuarioNotFound} from "../errors/usuario.errors.js";
import {PacienteError, PacienteNotFound} from "../errors/paciente.errors.js";
import TurnoService from "./turno.service.js";

export default class PacienteService {
    constructor({
                    pacienteRepository = new PacienteRepository(),
                    usuarioRepository = new UsuarioRepository(),
                    turnoService = new TurnoService()
                } = {}) {
        this.pacienteRepository = pacienteRepository;
        this.usuarioRepository = usuarioRepository;
        this.turnoService = turnoService;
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

    /*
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
    }*/
    createPaciente(data) {
        // Validar que los datos requeridos existan
        const required = ['usuario', 'dni', 'nombre', 'apellido'];
        const missing = required.filter(field => !data[field]);
        
        if (missing.length > 0) {
            throw new PacienteError(400, `Faltan datos obligatorios: ${missing.join(', ')}`);
        }

        return this.usuarioRepository
            .findById(data.usuario)
            .then(usuario => {
                if (!usuario) {
                    throw new UsuarioNotFound(data.usuario);
                }
                
                // Validar que el DNI no esté duplicado
                return this.pacienteRepository.findByDni(data.dni)
                    .then(existente => {
                        if (existente) {
                            throw new PacienteError(400, 'Ya existe un paciente con ese DNI');
                        }
                        return this.pacienteRepository.create(data);
                    });
            })
            .catch(error => {
                if (error.code === 11000) {
                    throw new PacienteError(400, "Este usuario ya tiene un paciente asociado");
                }
                if (error instanceof PacienteError || error instanceof UsuarioNotFound) {
                    throw error;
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

    getTurnosPaciente(id) {
        return this.turnoService.getHistorialPaciente(id)
            .catch(error => {
                throw new DatabaseError(
                    "Error obteniendo turnos del paciente",
                    error
                );
            });
    }

}