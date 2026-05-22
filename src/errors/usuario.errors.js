export class UsuarioError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}
export class UsuarioNotFound extends UsuarioError{
    constructor(id){
        super(404, `Usuario no encontrado. ID: ${id} `);
    }
}

export class UsuarioValidation extends UsuarioError {
    constructor(message, detalles = null) {
        super(400, message);
        this.detalles = detalles;
    }
}