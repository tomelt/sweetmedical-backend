export class NotificacionError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}

export class InvalidNotificacionError extends NotificacionError {
  constructor(notificacion) {
    super(400, `Notificación inválida: ${JSON.stringify(notificacion)}`);
  }
}

export class InvalidFiltroNotificacionError extends NotificacionError {
  constructor(filtro) {
    super(400, `Filtro de notificación inválido: ${JSON.stringify(filtro)}`);
  }
}

export class NotificacionNotFound extends NotificacionError {
  constructor(id) {
    super(404, `Id notificación: ${id} inválido`);
  }
}