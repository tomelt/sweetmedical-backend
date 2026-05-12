export class MedicoError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}

export class InvalidMedicoError extends MedicoError {
  constructor(medico) {
    super(400, `Médico: ${medico} inválido`);
  }
}

export class InvalidSedeError extends MedicoError {
  constructor(sede) {
    super(400, `Sede: ${sede} inválida`);
  }
}

export class MedicoAlreadyExists extends MedicoError {
  constructor(matricula) {
    super(409, `El médico con matricula ${matricula} ya existe`);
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
    super(404, `Id médico: ${id} inválido`);
  }
}

export class DisponibilidadNotFound extends MedicoError {
  constructor(id) {
    super(404, `Id disponibilidad: ${id} inválido`);
  }
}

export class DisponibilidadAlreadyExistsError extends MedicoError {
  constructor() {
    super(409, "El horario no se encuentra disponible");
  }
}

export class InvalidId extends MedicoError {
  constructor(id) {
    super(400, `Id ${id} inválido`);
  }
}

export class InvalidPracticaError extends MedicoError {
  constructor(practica) {
    super(400, `Práctica: ${practica} inválida`);
  }
}

export class InvalidEspecialidadError extends MedicoError {
  constructor(especialidad) {
    super(400, `Especialidad: ${especialidad} inválida`);
  }
}
