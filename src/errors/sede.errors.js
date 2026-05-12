export class SedeError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}

export class SedeNotFound extends SedeError {
    constructor(id) {
        super(404, `Sede con id: ${id} no encontrada`);
    }
}