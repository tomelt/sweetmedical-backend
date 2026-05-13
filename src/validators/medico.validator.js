import { medicoSchema } from "../schemas/zodSchemas/medico.schema.js";
import { InvalidMedicoError } from "../errors/medico.errores.js";
import { disponibilidadSchema } from '../schemas/zodSchemas/disponibilidad.schema.js';
import { sedeSchema } from '../schemas/zodSchemas/sede.schema.js';
import { modificacionPracticaSchema } from '../schemas/zodSchemas/modificacionPractica.schema.js';
import { InvalidPractica, InvalidSedeError } from '../errors/medico.errores.js';

export default class MedicoValidator {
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
