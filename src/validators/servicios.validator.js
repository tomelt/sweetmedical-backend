import {InvalidEspecialidadError, InvalidPracticaError} from "../errors/servicio.errores.js"
export default class ServiciosValidador {
    servicioSchema = z.object({
        nombre: z.string().trim().min(1)
    });

    validarEpecialidad(unaEspecialidad) {
        const resultadoEspecialidad = this.servicioSchema.safeParse(unaEspecialidad);
        if (!resultadoEspecialidad.success) {
            throw new InvalidEspecialidadError(unaEspecialidad);
        }
        return resultadoEspecialidad.data;
    }

    validarPractica(unaPractica) {
        const resultadoPractica = this.servicioSchema.safeParse(unaPractica);
        if (!resultadoPractica.success) {
            throw new InvalidPracticaError(unaPractica);
        }
        return resultadoPractica.data;
    }
}
