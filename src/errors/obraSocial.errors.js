export class ObraSocialError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
        this.name = this.constructor.name;
    }
}

export class InvalidObraSocialError extends ObraSocialError {
    constructor() {
        super(400, 'Datos de obra social inválidos');
    }
}
