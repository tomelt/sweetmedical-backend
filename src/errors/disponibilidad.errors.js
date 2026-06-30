export class DisponibilidadError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}

export class InvalidDisponibilidadError extends DisponibilidadError {
  constructor(disponibilidad, zodErrors) {
    super(400, "Disponibilidad inválida");
    this.detalles = zodErrors?.issues?.map(i => ({
      campo: i.path.join("."),
      mensaje: i.message,
    }));
  }
}

export class DisponibilidadNotFound extends DisponibilidadError {
  constructor(id) {
    super(404, `Id disponibilidad: ${id} inválido`);
  }
}

export class DisponibilidadAlreadyExistsError extends DisponibilidadError {
  constructor() {
    super(409, "El horario no se encuentra disponible");
  }
}