export class MedicoError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name; //Setear dinamicamente el nombre del error
  }
}

export class InvalidTimeError extends MedicoError {
  constructor() {
    super(400, "Horario inválido");
  }
}

export class InvalidadDiaDeSemanaError extends MedicoError {
  constructor(diaSemana) {
    super(400, `DiaDeSemana: ${diaSemana} inválido`);
  }
}

export class InvalidDisponibilidadError extends MedicoError {
  constructor(disponibilidad) {
    super(400, `Disponibilidad: ${disponibilidad} inválida`);
  }
}

export class MedicoNotFound extends MedicoError {
  constructor(id) {
    super(404, `Id: ${id} inválido`);
  }
}

export class DisponibilidadAlreadyExistsError extends MedicoError {
  constructor() {
    super(409, "El horario no se encuentra disponible");
  }
}
