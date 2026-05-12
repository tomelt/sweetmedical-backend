export class ServicioError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}


export class InvalidPracticaError extends ServicioError {
  constructor(practica) {
    super(400, `Práctica: ${practica} inválida`);
  }
}

export class InvalidEspecialidadError extends ServicioError {
  constructor(especialidad) {
    super(400, `Especialidad: ${especialidad} inválida`);
  }
}

export class EspecialidadNotFound extends ServicioError{
  constructor(id) {
    super(404, `Id especialidad: ${id} inválido`);
  }
}

export class PracticaNotFound extends ServicioError{
  constructor(id) {
    super(404, `Id práctica: ${id} inválido`);
  }
}
