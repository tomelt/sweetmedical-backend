import { pacienteSchema } from "../schemas/zodSchemas/paciente.schema.js";
import { InvalidPacienteError } from "../errors/paciente.errors.js";

export default class PacienteValidator {
    validarPaciente(unPaciente) {
        const resultado = pacienteSchema.safeParse(unPaciente);
        if (!resultado.success) {
            throw new InvalidPacienteError(unPaciente);
        }
        return resultado.data;
    }
}

