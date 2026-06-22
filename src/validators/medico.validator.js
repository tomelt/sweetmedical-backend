import { medicoSchema } from "../schemas/zodSchemas/medico.schema.js";
import { InvalidMedicoError } from "../errors/medico.errores.js";
import { sedeSchema } from '../schemas/zodSchemas/sede.schema.js';
import { modificacionPracticaSchema } from '../schemas/zodSchemas/modificacionPractica.schema.js';
import { InvalidPractica, InvalidSedeError } from '../errors/medico.errores.js';
import { especialidadSchema } from "../schemas/zodSchemas/especialidad.schema.js";
import { InvalidEspecialidadError } from "../errors/servicio.errores.js";
import { practicaSchema } from "../schemas/zodSchemas/practica.schema.js";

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

  validarEspecialidad(unaEspecialidad){
    const resultadoEspecialidad = especialidadSchema.safeParse(unaEspecialidad);
    if (!resultadoEspecialidad.success) {
      throw new InvalidEspecialidadError(unaEspecialidad);
    }
    return resultadoEspecialidad.data;
  }

  validarPractica(unaPractica){
    const resultadoPractica = practicaSchema.safeParse(unaPractica);
    if (!resultadoPractica.success) {
      throw new InvalidPractica(unaPractica);
    }
    return resultadoPractica.data;
  }
  }

