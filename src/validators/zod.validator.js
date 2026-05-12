import { disponibilidadSchema } from '../schemas/zodSchemas/disponibilidad.schema.js';
import { InvalidDisponibilidadError,InvalidMedicoError, InvalidSedeError } from '../errors/medico.errors.js';
import { medicoSchema } from '../schemas/zodSchemas/medico.schema.js';
import { sedeSchema } from '../schemas/zodSchemas/sede.schema.js';

export class zodValidator {
  constructor() {}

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
  
  //delegar a validador de medico
  validarMedico(unMedico) {
    const resultadoMedico = medicoSchema.safeParse(unMedico);
    if (!resultadoMedico.success) {
      throw new InvalidMedicoError(unMedico);
    }
    return resultadoMedico.data;
  }

  //delegar a validador de sede
  validarSede(unaSede) {
    const resultadoSede = sedeSchema.safeParse(unaSede);
    if (!resultadoSede.success) {
      throw new InvalidSedeError(unaSede);
    }
    return resultadoSede.data;
  }

  
}

export default new zodValidator();

