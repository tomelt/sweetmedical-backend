export class MedicoError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}

export class InvalidMedicoError extends MedicoError {
  constructor(medico, zodErrors) {
    super(400, "Médico inválido");
    this.detalles = zodErrors?.issues?.map(i => ({
      campo: i.path.join("."),
      mensaje: i.message,
    }));
  }
}

export class MedicoAlreadyExistsError extends MedicoError {
  constructor(matricula) {
    super(409, `Ya existe un médico con matrícula: ${matricula}`);
  }
}

export class InvalidTimeError extends MedicoError {
  constructor() {
    super(400, "Horario inválido");
  }
}

export class InvalidSedeError extends MedicoError {
  constructor(sede, zodErrors) {
    super(400, "Sede inválida");
    this.detalles = zodErrors?.issues?.map(i => ({
      campo: i.path.join("."),
      mensaje: i.message,
    }));
  }
}

export class SedeNotFound extends MedicoError {
  constructor(id) {
    super(404, `Sede con id: ${id} no encontrada`);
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
    super(400,`Id ${id} inválido` );
  }
}

export class PracticaNotFound extends MedicoError {
  constructor(id) {
    super(404,`Práctica ${id} no encontrada` );
  }
}

export class EspecialidadNotFound extends MedicoError {
  constructor(id) {
    super(404,`Especialidad ${id} no encontrada` );
  }
}

export class InvalidPractica extends MedicoError {
  constructor(practica, zodErrors) {
    super(400, "Práctica inválida");
    this.detalles = zodErrors?.issues?.map(i => ({
      campo: i.path.join("."),
      mensaje: i.message,
    }));
  }
}
export class EspecialidadAlredyExists extends MedicoError {
  constructor(id) {
    super(400,`La especialidad ${id} ya existe` );
  }
}

export class PracticaAlredyExists extends MedicoError {
  constructor(id) {
    super(400,`La practica ${id} ya existe` );
  }
}

export class CamposInsuficientes extends MedicoError{
  constructor(){
    super(400,`Se debe modificar algun campo` )
  }
}
