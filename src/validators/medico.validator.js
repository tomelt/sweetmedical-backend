import { disponibilidadSchema } from '../schemas/disponibilidad.schema.js';
import { medicoSchema } from '../schemas/medico.schema.js';
import { sedeSchema } from '../schemas/sede.schema.js';
import { modificacionPracticaSchema } from '../schemas/modificacionPractica.schema.js';
import { InvalidMedicoError, InvalidPractica, InvalidSedeError } from '../errors/medico.errores.js';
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
      throw new InvalidPractica(unaPractica);
    }
    return resultadoPractica.data;
  }
}