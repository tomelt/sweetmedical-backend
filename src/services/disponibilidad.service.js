import { MedicoNotFound, DisponibilidadNotFound } from '../errors/medico.errors.js';
import Disponibilidad from '../models/disponibilidad.model.js';

export default class DisponibilidadService {
    constructor(medicoRepository, disponibilidadRepository) {
        this.medicoRepository = medicoRepository;
        this.disponibilidadRepository = disponibilidadRepository;
    }

    toDto(disponibilidad) {
        return {
            id: disponibilidad._id,
            dia: disponibilidad.dia,
            horaDesde: disponibilidad.horaDesde,
            horaHasta: disponibilidad.horaHasta,
            sede: disponibilidad.sede
        };
    }

    create(idMedico, data) {
        return this.validarMedico(idMedico)
            .then(() => {
                const nuevaDisponibilidad = new Disponibilidad(data.dia, data.horaDesde, data.horaHasta, data.sede);
                return this.disponibilidadRepository.save({ ...nuevaDisponibilidad, medico: idMedico });
            })
            .then((dispGuardada) => {
                return this.medicoRepository.addDisponibilidad(idMedico, dispGuardada._id)
                    .then(() => dispGuardada);
            })
            .then((dispGuardada) => this.toDto(dispGuardada));
    }

    validarMedico(medicoId) {
        return this.medicoRepository.findById(medicoId)
            .then((medico) => {
                if (!medico) {
                    throw new MedicoNotFound(medicoId);
                }
                return medico;
            });
    }

    findAll(idMedico) {
        return this.validarMedico(idMedico)
            .then(() => this.disponibilidadRepository.findByMedicoId(idMedico))
            .then((disponibilidades) => disponibilidades.map((disp) => this.toDto(disp)));
    }

    delete(idDisponibilidad) {
        return this.validarDisponibilidad(idDisponibilidad)
            .then(() => this.disponibilidadRepository.delete(idDisponibilidad));
    }

    validarDisponibilidad(idDisponibilidad) {
        return this.disponibilidadRepository.findById(idDisponibilidad)
            .then((disponibilidad) => {
                if (!disponibilidad) {
                    throw new DisponibilidadNotFound(idDisponibilidad);
                }
                return disponibilidad;
            });
    }

    update(idDisponibilidad, data) {
        return this.validarDisponibilidad(idDisponibilidad)
            .then(() => this.disponibilidadRepository.update(idDisponibilidad, data))
            .then((disponibilidadActualizada) => this.toDto(disponibilidadActualizada));
    }
}