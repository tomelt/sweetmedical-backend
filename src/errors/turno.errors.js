export class TurnoError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
        this.name = this.constructor.name;
    }
}

export class TurnoNotFound extends TurnoError {
    constructor(id) {
        super(404, `Turno con id: ${id} no encontrado`);
    }
}

export class ValidationError extends TurnoError {
    constructor(message, detalles = null) {
        super(400, message);
        this.detalles = detalles;
    }
}

export class FechaPasadaError extends TurnoError {
    constructor() {
        super(400, 'La fecha del turno debe ser futura');
    }
}

export class SedeInvalidaError extends TurnoError {
    constructor(sedeId) {
        super(400, `El médico no atiende en la sede: ${sedeId}`);
    }
}

export class PracticaNoOfrecidaError extends TurnoError {
    constructor() {
        super(400, 'El médico no ofrece esta práctica');
    }
}

export class TurnoNoDisponibleError extends TurnoError {
    constructor() {
        super(409, 'El turno ya se encuentra reservado o no está disponible');
    }
}

export class FueraDeHorarioError extends TurnoError {
    constructor() {
        super(400, 'El turno está fuera del horario de atención del médico');
    }
}

export class CancelacionTardiaError extends TurnoError {
    constructor() {
        super(400, 'El turno solo puede cancelarse hasta 1 hora antes');
    }
}

export class TransicionEstadoInvalidaError extends TurnoError {
    constructor(estadoActual, estadoNuevo) {
        super(400, `No se puede pasar del estado ${estadoActual} a ${estadoNuevo}`);
    }
}

export class PracticaRequeridaError extends TurnoError {
    constructor() {
        super(400, 'La práctica es requerida para crear un turno');
    }
}