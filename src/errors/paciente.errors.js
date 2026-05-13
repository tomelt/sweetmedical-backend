export class PacienteError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}
export class PacienteNotFound extends PacienteError{
    constructor(id){
        super(404, `Paciente no encontrado. ID: ${id} `);
    }
}

export class PacienteValidationError extends PacienteError {
    constructor(message, detalles = null) {
        super(400, message);
        this.detalles = detalles;
    }
}
