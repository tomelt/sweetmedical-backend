export class MedicoError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}

export class InvalidMedicoError extends MedicoError {
  constructor(medico) {
    super(400, `Medico: ${medico} inválido`);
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

export class MedicoAlreadyExistsError extends MedicoError {
  constructor(matricula) {
    super(409, `Ya existe un médico con matrícula: ${matricula}`);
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
  constructor(pracitca) {
    super(400,`La practica ${practica} inválida` );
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

export class InvalidSedeError extends MedicoError {
  constructor(medico) {
    super(400, `Medico: ${medico} inválido`);
  }
}
