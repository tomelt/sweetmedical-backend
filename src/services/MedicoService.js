import { MedicoRepository } from "../repositories/MedicoRepository.js";
import { DisponibilidadHoraria } from "../models/disponibilidadHoraria.js";
import { DiaSemana } from "../models/DiaSemana.js";
import { horarioSchema } from "../utils/medicoZod.js";
import { InvalidTimeError, MedicoNotFound} from "../errors/MedicoErrores.js";
export class MedicoService {
  constructor({ medicoRepository = new MedicoRepository() } = {}) {
    this.medicoRepository = medicoRepository;
  }

  //Post
  createHorarioDisponible(medicoId, nuevoHorario) {
    const result = horarioSchema.safeParse(nuevoHorario)

    if (!result.success) {
      throw new InvalidTimeError() 
    }
    console.log(result.data)
    const { diaSemana, horaDesde, horaHasta } = result.data;

    const disponibilidad = new DisponibilidadHoraria(
      diaSemana,
      horaDesde,
      horaHasta
    );

    return this.medicoRepository
      .findMedicoById(medicoId)
      .then(medico => {
        if (!medico) throw new MedicoNotFound(medicoId)

        medico.agregarDisponibilidad(disponibilidad)

        //en un futuro le agregamos un funcion a repository para q refleje el cambio en la bd

        return disponibilidad
      })

  }

  //Put
  updateDisponibilidadHoraria(params, body) {
    const id = this.validarIdMedico(params.id);
    const disponibilidadHorariaActualizada = new DisponibilidadHoraria(
      params.diaSemana,
      body.horarioDesde,
      body.horarioHasta,
    );

    return this.medicoRepository.updateDisponibilidadHoraria(
      id,
      disponibilidadHorariaActualizada,
    );
  }

  validarIdMedico(idMedico) {
    if (this.medicoRepository.existeId(idMedico)) {
      throw new Error("Id invalido");
    }
    return idMedico;
  }

  //Delete
  deleteHorarioDisponible(medicoId, horario) {
    return null;
  }

  //Get
  getHorariosDisponiblesByCode(medicoId) {
    return null;
  }
}
