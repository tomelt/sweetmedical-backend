import { disponibilidadSchema } from '../schemas/zodSchemas/disponibilidad.schema.js';
import { InvalidDisponibilidadError, InvalidMedicoError, InvalidSedeError, InvalidPracticaError, InvalidEspecialidadError } from '../errors/medico.errors.js';
import { medicoSchema } from '../schemas/zodSchemas/medico.schema.js';
import { sedeSchema } from '../schemas/zodSchemas/sede.schema.js';
import { especialidadSchema } from '../schemas/zodSchemas/especialidad.schema.js';
import { practicaSchema } from '../schemas/zodSchemas/practica.schema.js'
import { modificacionPracticaSchema } from '../schemas/modificacionPractica.schema.js';
export default class medicoValidator {
  /*
  validarDisponibilidad(unaDisponibilidad) {
    const resultadoDisponibilidad = disponibilidadSchema.safeParse(unaDisponibilidad);
    if (!resultadoDisponibilidad.success) {
      throw new InvalidDisponibilidadError(unaDisponibilidad);
    }
    return resultadoDisponibilidad.data;
  }

  validarDisponibilidadUpdate(unaDisponibilidadActualizada) {
    const resultadoDisponibilidad = disponibilidadSchema.partial().safeParse(unaDisponibilidadActualizada);
    if (!resultadoDisponibilidad.success) {
      throw new InvalidDisponibilidadError(unaDisponibilidadActualizada);
    }
    return resultadoDisponibilidad.data;
  }
  */
  validarMedico(unMedico) {
    const resultadoMedico = medicoSchema.safeParse(unMedico);
    if (!resultadoMedico.success) {
      throw new InvalidMedicoError(unMedico);
    }
    return resultadoMedico.data;
  }

  validarSede(unaSede) {
    const resultadoSede = sedeSchema.safeParse(unaSede);
    if (!resultadoSede.success) {
      throw new InvalidSedeError(unaSede);
    }
    return resultadoSede.data;
  }

  validarModificacionPractica(unaPractica) {
    const resultadoPractica = modificacionPracticaSchema.safeParse(unaPractica);
    if (!resultadoPractica.success) {
      throw new InvalidPracticaError(unaPractica);
    }
    return resultadoPractica.data;
  }
}