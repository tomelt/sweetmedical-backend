import { describe, it, expect, beforeEach } from "@jest/globals";
import { NotificacionService } from "../services/notificacion.service.js";
import { NotificacionNotFound } from "../errors/notificacion.errores.js";

describe("NotificacionService", () => {
  let service
  let notificacionRepository

  const usuarioDestinatario = "usuarioDestinatarioId"
  const usuarioRemitente = "usuarioRemitenteId"

  const notificacionNoLeida = {
    _id: "notificacion1",
    destinatario: usuarioDestinatario,
    remitente: usuarioRemitente,
    mensaje: "Turno confirmado",
    fechaHoraCreacion: new Date("2026-05-13T10:00:00"),
    fechaHoraLeida: null,
    leida: false,
    marcarComoLeida() {
      this.leida = true
      this.fechaHoraLeida = new Date()
    }
  }

  const notificacionLeida = {
    _id: "notificacion2",
    destinatario: usuarioDestinatario,
    remitente: usuarioRemitente,
    mensaje: "Turno leído",
    fechaHoraCreacion: new Date("2026-05-13T11:00:00"),
    fechaHoraLeida: new Date("2026-05-13T12:00:00"),
    leida: true,
  }

  beforeEach(() => {
    notificacionRepository = {
      findByDestinatario: (idUsuario, filtros = {}) => {
        const notificaciones = [notificacionNoLeida, notificacionLeida]

        return Promise.resolve(
          notificaciones.filter((n) => {
            const coincideUsuario = n.destinatario === idUsuario
            const coincideLeida =
              filtros.leida === undefined || n.leida === filtros.leida

            return coincideUsuario && coincideLeida
          })
        )
      },

      save: (notificacion) => {
        return Promise.resolve({
          _id: "notificacionNueva",
          ...notificacion,
        })
      },

      findByIdAndDestinatario: (idNotificacion, idUsuario) => {
        if (
          idNotificacion === notificacionNoLeida._id &&
          idUsuario === usuarioDestinatario
        ) {
          return Promise.resolve({ ...notificacionNoLeida })
        }

        return Promise.resolve(null)
      },

      update: (notificacion) => {
        return Promise.resolve(notificacion)
      }
    }

    service = new NotificacionService({notificacionRepository})
  })

  it("devuelve las notificaciones de un usuario", () => {
    return service.getNotificaciones(usuarioDestinatario).then((notificaciones) => {
      expect(notificaciones).toHaveLength(2)

      notificaciones.forEach((n) => {
        expect(n.destinatario).toBe(usuarioDestinatario)
      })
    })
  })

  it("devuelve solo las notificaciones no leídas de un usuario", () => {
    return service
      .getNotificaciones(usuarioDestinatario, { leida: false })
      .then((notificaciones) => {
        expect(notificaciones).toHaveLength(1)
        expect(notificaciones[0].leida).toBe(false)
        expect(notificaciones[0].fechaHoraLeida).toBeNull()
      })
  })

  it("devuelve solo las notificaciones leídas de un usuario", () => {
    return service
      .getNotificaciones(usuarioDestinatario, { leida: true })
      .then((notificaciones) => {
        expect(notificaciones).toHaveLength(1)
        expect(notificaciones[0].leida).toBe(true)
        expect(notificaciones[0].fechaHoraLeida).toBeInstanceOf(Date)
      })
  })

  it("crea una notificación para un usuario", () => {
    return service
      .createNotificacion(usuarioDestinatario, {
        remitente: usuarioRemitente,
        mensaje: "Nuevo turno asignado",
      })
      .then((notificacion) => {
        expect(notificacion.id).toBe("notificacionNueva")
        expect(notificacion.destinatario).toBe(usuarioDestinatario)
        expect(notificacion.remitente).toBe(usuarioRemitente)
        expect(notificacion.mensaje).toBe("Nuevo turno asignado")
        expect(notificacion.leida).toBe(false)
        expect(notificacion.fechaHoraCreacion).toBeInstanceOf(Date)
        expect(notificacion.fechaHoraLeida).toBeNull()
      })
  })

  it("marca como leída una notificación existente", () => {
    return service
      .updateNotificacion(usuarioDestinatario, "notificacion1")
      .then((notificacion) => {
        expect(notificacion.id).toBe("notificacion1")
        expect(notificacion.leida).toBe(true)
        expect(notificacion.fechaHoraLeida).toBeInstanceOf(Date)
      })
  })

  it("lanza NotificacionNotFound si la notificación no existe", () => {
    return expect(
      service.updateNotificacion(usuarioDestinatario, "notificacionInexistente")
    ).rejects.toThrow(NotificacionNotFound)
  })
})