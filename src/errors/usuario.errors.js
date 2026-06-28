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

export class InvalidUsuarioError extends UsuarioError {
  constructor(usuario) {
    super(400, `Usuario: ${usuario} inválido`);
  }
}