export class PlanError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}

export class PlanNotFound extends PlanError {
    constructor(id) {
        super(404, `Plan con id: ${id} no encontrado`);
    }
}