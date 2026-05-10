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

    async create(idMedico, data) {
        const medico = await this.validarMedico(idMedico);
        const nuevaDisponibilidad = new Disponibilidad(data.dia, data.horaDesde, data.horaHasta, data.sede);

        const dispGuardada = await this.disponibilidadRepository.save({ ...nuevaDisponibilidad, medico: idMedico });
        await this.medicoRepository.addDisponibilidad(idMedico, dispGuardada._id);

        return this.toDto(dispGuardada);
    }

    async validarMedico(medicoId) {
        const medico = await this.medicoRepository.findById(medicoId);
        if (!medico) {
            throw new MedicoNotFound(medicoId);
        }
        return medico;
    }

    async findAll(idMedico) {
        await this.validarMedico(idMedico);
        const disponibilidades = await this.disponibilidadRepository.findByMedicoId(idMedico);
        return disponibilidades.map(disp => this.toDto(disp));
    }

    async delete(idDisponibilidad) {
        await this.validarDisponibilidad(idDisponibilidad);
        await this.disponibilidadRepository.delete(idDisponibilidad);
    }

    async validarDisponibilidad(idDisponibilidad) {
        const disponibilidad = await this.disponibilidadRepository.findById(idDisponibilidad);
        if (!disponibilidad) {
            throw new DisponibilidadNotFound(idDisponibilidad);
        }
        return disponibilidad;
    }

    async update(idDisponibilidad, data) {
        await this.validarDisponibilidad(idDisponibilidad);
        const disponibilidadActualizada = await this.disponibilidadRepository.update(idDisponibilidad, data);
        return this.toDto(disponibilidadActualizada);
    }
        
}