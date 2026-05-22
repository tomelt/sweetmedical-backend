export class DisponibilidadError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}

export class InvalidDisponibilidadError extends DisponibilidadError {
  constructor(disponibilidad) {
    super(400, `Disponibilidad: ${disponibilidad} inválida`);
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