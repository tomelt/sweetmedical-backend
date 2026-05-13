import DisponibilidadRepository from '../repositories/disponibilidad.repository.js';
import MedicoService from './medico.service.js';
import Disponibilidad from '../models/disponibilidad.model.js';
import { DisponibilidadNotFound } from '../errors/medico.errors.js';
export default class DisponibilidadService {
    constructor({ medicoService = new MedicoService(), disponibilidadRepository = new DisponibilidadRepository() } = {}) {
        this.medicoService = medicoService;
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

    //Post
    create(idMedico, data) {
        return this.medicoService.validarMedico(idMedico)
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

    //Delete
    delete(idDisponibilidad) {
        return this.validarDisponibilidad(idDisponibilidad)
            .then(() => this.disponibilidadRepository.delete(idDisponibilidad));
    }

    //Get
    findAll(idMedico) {
        return this.validarMedico(idMedico)
            .then(() => this.disponibilidadRepository.findByMedicoId(idMedico))
            .then((disponibilidades) => disponibilidades.map((disp) => this.toDto(disp)));
    }

    //Patch
    update(idDisponibilidad, data) {
        return this.validarDisponibilidad(idDisponibilidad)
            .then(() => this.disponibilidadRepository.update(idDisponibilidad, data))
            .then((disponibilidadActualizada) => this.toDto(disponibilidadActualizada));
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

    validarDisponibilidad(idDisponibilidad) {
        return this.disponibilidadRepository.findById(idDisponibilidad)
            .then((disponibilidad) => {
                if (!disponibilidad) {
                    throw new DisponibilidadNotFound(idDisponibilidad);
                }
                return disponibilidad;
            });
    }
}

/*
import { MedicoService } from "./medico.service.js";
import { DisponibilidadRepository } from "../repositories/disponibilidad.repository.js"
import { DisponibilidadNotFound, } from "../errors/medico.errores.js";
//PARA QUE SE USA???
import { id } from "zod/v4/locales";

export class DisponibilidadService {
  constructor(
    { disponibilidadRepository = new DisponibilidadRepository(), medicoService = new MedicoService() } = {}) {

    this.disponibilidadRepository = disponibilidadRepository;
    this.medicoService = medicoService
  }

  //Post
  createDisponibilidadHoraria(medicoId, dataDisponibilidad) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {

        //en un futuro le agregamos un funcion a repository para q refleje el cambio en la bd
        return this.disponibilidadRepository.saveDisponibilidad(medico, dataDisponibilidad);
      })
  }

  //Put
  updateDisponibilidadHoraria(medicoId, disponibilidadId, disponibilidadActualizado) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {
        this.verificarDisponibilidad(medico, disponibilidadId);

        medico.validarHorarios(disponibilidadActualizado, disponibilidadId);
        medico.actualizarDisponibilidad(
          disponibilidadId,
          disponibilidadActualizado,
        );

        return disponibilidadActualizado;
      })
  }

  //Delete
  deleteHorarioDisponible(medicoId, disponibilidadId) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {
        this.verificarDisponibilidad(medico, disponibilidadId);
        medico.eliminarDisponibilidad(disponibilidadId);
      })
  }

  //Get Disponibilidades seria mejor nombre tal vez getHorariosDiaSemana
  getHorariosDisponibles(medicoId, diaSemana) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {

        let disponibilidades = medico.disponibilidades;

        if (diaSemana) {
          disponibilidades = disponibilidades.filter(
            (d) => d.diaSemana === diaSemana,
          );
        }
        return disponibilidades;
      })
  }

  //Get Disponibilidad seria getHorariosPorIdDisponibilidad
  getDisponibilidadHoraria(medicoId, idDisponibilidad) {
    return this.medicoService.buscarMedicoById(medicoId)
      .then((medico) => {
        const disponibilidadId = parseInt(idDisponibilidad);
        const disponibilidad = medico.encontrarDisponibilidad(disponibilidadId);

        if (!disponibilidad) throw new DisponibilidadNotFound(idDisponibilidad);

        return disponibilidad;
      })
  }

  verificarDisponibilidad(medico, idDisponibilidad) {
    if (!medico.tieneDisponibilidad(idDisponibilidad))
      throw new DisponibilidadNotFound(idDisponibilidad);
  }
}
  */