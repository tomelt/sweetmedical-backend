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

export class InvalidPlanError extends PlanError {
    constructor() {
        super(400, 'Datos de plan inválidos');
    }
}

export class PlanDuplicadoError extends PlanError {
    constructor(nombre) {
        super(409, `Ya existe un plan con el nombre '${nombre}' para esa obra social`);
    }
}