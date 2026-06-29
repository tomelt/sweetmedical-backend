import MedicoRepository from "../repositories/medico.repository.js";
import DisponibilidadHoraria from "../models/disponibilidadHoraria.model.js";
import { MedicoNotFound, DisponibilidadNotFound, MedicoAlreadyExistsError } from "../errors/medico.errors.js";
import { EspecialidadAlredyExists, EspecialidadNotFound, InvalidPractica, PracticaAlredyExists, PracticaNotFound } from "../errors/medico.errores.js";
import EspecialidadService from "./especialidad.service.js";
import PracticaService from "./practica.service.js";
import Especialidad from "../models/especialidad.model.js";
import SedeService from "./sede.service.js";

export default class MedicoService {
    constructor({
        medicoRepository = new MedicoRepository(),
        especialidadService = new EspecialidadService(),
        practicaService = new PracticaService(),
        sedeService = new SedeService() }
        = {}) {
        this.medicoRepository = medicoRepository;
        this.especialidadService = especialidadService;
        this.practicaService = practicaService;
        this.sedeService = sedeService;
    }

    //MEDICO -----------------------------------------------------------------------------------------------------------------------------
 /*   create(data) {
        return this.validarExistencia(data.matricula)
            .then(() => this.medicoRepository.create(data));
    }*/

    create(data) {
        // Validar que los datos requeridos existan
        const required = ['usuario', 'matricula', 'nombre'];
        const missing = required.filter(field => !data[field]);
        
        if (missing.length > 0) {
            throw new MedicoError(400, `Faltan datos obligatorios: ${missing.join(', ')}`);
        }

        return this.medicoRepository.create(data)
            .then(result => {
            return result;
        })
        .catch(error => {
            throw error;
        });;
    }

    delete(idMedico) {
        return this.validarExistenciaId(idMedico)
            .then(() => this.medicoRepository.delete(idMedico));
    }

    getByUsuarioId(usuarioId) {
    return this.medicoRepository.findByUsuarioId(usuarioId)
        .then(medico => {
            if (!medico) throw new MedicoError(404, `Medico no encontrado`);
            return medico;
        });
    }

    validarExistenciaId(idMedico) {
        return this.medicoRepository.findMedicoById(idMedico)
            .then(medico => {
                if (!medico)
                    throw new MedicoNotFound(idMedico);
                return medico;
            });
    }

    findAll() {
        return this.medicoRepository.findAll();
    }

    validarExistencia(matricula) {
        return this.medicoRepository.findByMatricula(matricula)
            .then(medico => {
                if (medico) throw new MedicoAlreadyExistsError(matricula);
            });
    }

    // DISPONIBILIDADES -------------------------------------------------------------------------------------------------------------------
    createDisponibilidad(idMedico, data) {
        return this.validarExistenciaId(idMedico)
            .then((medico) => {
                return this.sedeService.validarSede(data.sedeId)
                    .then((sede) => {
                        const nuevaDisponibilidad = new DisponibilidadHoraria(data.diaSemana, data.horaDesde, data.horaHasta, data.sedeId);
                        medico.agregarDisponibilidad(nuevaDisponibilidad);
                        return this.medicoRepository.update(medico);
                    })
                    .then(medicoGuardado => medicoGuardado.disponibilidades.at(-1));
            })
    }

    deleteDisponibilidad(idMedico, idDisponibilidad) {
        return this.medicoRepository.findMedicoById(idMedico)
            .then((medico) => {
                if (!medico) throw new MedicoNotFound(idMedico);
                medico.eliminarDisponibilidad(idDisponibilidad);
                return this.medicoRepository.update(medico);
            });
    }

    findAllDisponibilidades(idMedico, filtros = {}) {
        return this.medicoRepository.findAllDisponibilidades(idMedico)
            .then((medico) => {
                if (!medico) throw new MedicoNotFound(idMedico);

                if (filtros.especialidad) {
                    const tieneEspecialidad = medico.especialidades.some(
                        (e) => e._id.toString() === filtros.especialidad && !e.eliminado
                    );
                    if (!tieneEspecialidad) return [];
                }

                if (filtros.practica) {
                    const tienePractica = medico.practicas.some(
                        (p) => p._id.toString() === filtros.practica && !p.eliminado
                    );
                    if (!tienePractica) return [];
                }

                return medico.disponibilidades;
            });
    }

    updateDisponibilidad(idMedico, idDisponibilidad, data) {
        return this.medicoRepository.findMedicoById(idMedico)
            .then(medico => {
                if (!medico) throw new MedicoNotFound(idMedico);
                medico.actualizarDisponibilidad(idDisponibilidad, data);
                return this.medicoRepository.update(medico);
            })
            .then(medicoGuardado => {
                return medicoGuardado.disponibilidades.id(idDisponibilidad);
            });
    }

    //SERVICIOS --------------------------------------------------------------------------------------------------------------------------
    createEspecialidad(medicoId, especialidadId) {
        return this.validarExistenciaId(medicoId)
            .then((medico) => {
                const yaExiste = medico.especialidades.find(e => e.especialidad._id.toString() === especialidadId)
                if (yaExiste)
                    throw new EspecialidadAlredyExists(especialidadId)

                return this.especialidadService.findEspecialidad(especialidadId)
                    .then((especialidad) => {
                        return this.medicoRepository.addEspecialidad(medicoId, especialidadId)
                    })
            })
    }

    getEspecialidades(medicoId) {
        return this.validarExistenciaId(medicoId)
            .then((medico) => {
                return medico.especialidades.filter(e => !e.eliminado);
            })
    }

    getEspecialidad(medicoId, especialidadId) {
        return this.validarExistenciaId(medicoId)
            .then((medico) => {
                const especialidad = medico.especialidades.find(e => e.especialidad._id.toString() === especialidadId)
                if (!especialidad)
                    throw new EspecialidadNotFound(especialidadId)

                return especialidad
            })
    }

    //REVISARRRRR
    deleteEspecialidad(medicoId, especialidadId) {
        return this.validarExistenciaId(medicoId)
            .then(() => {
                return this.medicoRepository.deleteEspecialidad(medicoId, especialidadId)
                    .then((med) => {
                        if (!med)
                            throw new EspecialidadNotFound(especialidadId)
                        return med
                    })

            })
    }

    createPractica(medicoId, data) {
        return this.validarExistenciaId(medicoId)
            .then((medico) => {

                const yaExiste = medico.practicas.find(p => p._id.toString() === data.practicaId)
                if (yaExiste)
                    throw new PracticaAlredyExists(data.practicaId)

                return this.practicaService.findPractica(data.practicaId)
                    .then((practica) => {
                        const practicaBd = {
                            practica: practica._id,
                            especialidad: data.especialidadId,
                            nombre: practica.nombre,
                            codigo: practica.codigo,
                            duracionTurnoEnMins: data.duracionTurnoEnMins,
                            costo: data.costo,
                        }

                        return this.medicoRepository.addPractica(medicoId, practicaBd)
                    })
            })
    }

    getPracticas(medicoId) {
        return this.validarExistenciaId(medicoId)
            .then((medico) => {
                return medico.practicas.filter(p => !p.eliminado);
            })
    }

    getPractica(medicoId, practicaId) {
        return this.validarExistenciaId(medicoId)
            .then((medico) => {
                const practica = medico.practicas.find(p => p._id.toString() === practicaId)
                if (!practica)
                    throw new PracticaNotFound(practicaId)

                return practica
            })
    }

    updatePractica(medicoId, practicaId, nuevaPractica) {
        return this.validarExistenciaId(medicoId)
            .then((medico) => {
                const existe = medico.practicas.find(p => p._id.toString() === practicaId);
                if (!existe)
                    throw new PracticaNotFound(practicaId);

                return this.medicoRepository.updatePractica(medicoId, practicaId, nuevaPractica)
            })
    }

    deletePractica(medicoId, practicaId) {
        return this.validarExistenciaId(medicoId)
            .then(() => {

                return this.medicoRepository.deletePractica(medicoId, practicaId)
                    .then((med) => {
                        if (!med)
                            throw new PracticaNotFound(practicaId)
                        return med
                    })
            })
    }

}
