export class ServicioError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}

export class InvalidPracticaError extends ServicioError {
  constructor(practica, zodErrors) {
    super(400, "Práctica inválida");
    this.detalles = zodErrors?.issues?.map(i => ({
      campo: i.path.join("."),
      mensaje: i.message,
    }));
  }
}

export class InvalidEspecialidadError extends ServicioError {
  constructor(especialidad, zodErrors) {
    super(400, "Especialidad inválida");
    this.detalles = zodErrors?.issues?.map(i => ({
      campo: i.path.join("."),
      mensaje: i.message,
    }));
  }
}

export class EspecialidadNotFound extends ServicioError {
  constructor(id) {
    super(404, `Id especialidad: ${id} no encontrado`);
  }
}

export class EspecialidadesNotFound extends ServicioError {
  constructor() {
    super(404, `No se encontraron especialidades`);
  }
}

export class PracticaNotFound extends ServicioError {
  constructor(id) {
    super(404, `Id práctica: ${id} no encontrada`);
  }
}

export class PracticasNotFound extends ServicioError {
  constructor() {
    super(404, `No se encontraron prácticas`);
  }
}

export class PracticaAlreadyExists extends ServicioError {
  constructor(nombre, codigo) {
    super(409, `Ya existe una práctica con nombre '${nombre}' o código '${codigo}'`);
  }
}

export class EspecialidadAlreadyExists extends ServicioError {
  constructor(nombre) {
    super(409, `Ya existe una especialidad con nombre '${nombre}'`);
  }
}

export class PracticaAlreadyInEspecialidad extends ServicioError {
  constructor(idPractica, nombreEspecialidad) {
    super(409, `La práctica '${idPractica}' ya existe en la especialidad '${nombreEspecialidad}'`);
  }
}