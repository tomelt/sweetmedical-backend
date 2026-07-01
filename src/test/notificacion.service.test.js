import { jest, describe, test, expect, beforeEach } from '@jest/globals';
import { NotificacionService } from "../services/notificacion.service.js";
import { NotificacionNotFound } from "../errors/notificacion.errores.js";

describe("NotificacionService Tests", () => {
  let notificacionRepositoryMock;
  let service;

  const usuarioDestinatario = "usuarioDestinatarioId";
  const usuarioRemitente = "usuarioRemitenteId";

  const makeNotificacion = () => ({
    _id: "notificacion1",
    destinatario: usuarioDestinatario,
    remitente: usuarioRemitente,
    mensaje: "Turno confirmado",
    fechaHoraCreacion: new Date("2026-05-13T10:00:00"),
    fechaHoraLeida: null,
    leida: false,
    marcarComoLeida() {
      this.leida = true;
      this.fechaHoraLeida = new Date();
    },
    toDTO() {
      return {
        id: this._id,
        destinatario: this.destinatario,
        remitente: this.remitente,
        mensaje: this.mensaje,
        leida: this.leida,
        fechaHoraCreacion: this.fechaHoraCreacion,
        fechaHoraLeida: this.fechaHoraLeida,
      };
    }
  });

  beforeEach(() => {
    notificacionRepositoryMock = {
      save: jest.fn(),
      findByDestinatario: jest.fn(),
      findByIdAndDestinatario: jest.fn(),
      update: jest.fn(),
    };
    service = new NotificacionService({
      notificacionRepository: notificacionRepositoryMock
    });
  });

  describe("getNotificaciones", () => {
    test("obtener notificaciones de un usuario correctamente", async () => {
      const notificacion = makeNotificacion();
      notificacionRepositoryMock.findByDestinatario.mockResolvedValue([notificacion]);

      const resultado = await service.getNotificaciones(usuarioDestinatario, { leida: false });

      expect(notificacionRepositoryMock.findByDestinatario)
        .toHaveBeenCalledWith(usuarioDestinatario, { leida: false });
      expect(resultado).toHaveLength(1);
      expect(resultado[0]).toMatchObject({
        id: "notificacion1",
        destinatario: usuarioDestinatario,
        remitente: usuarioRemitente,
        mensaje: "Turno confirmado",
        leida: false
      });
    });
  });

  describe("createNotificacion", () => {
    test("crear una notificación correctamente", async () => {
      const notificacion = makeNotificacion();
      notificacionRepositoryMock.save.mockResolvedValue(notificacion);

      const resultado = await service.createNotificacion(usuarioDestinatario, {
        remitente: usuarioRemitente,
        mensaje: "Turno confirmado"
      });

      expect(notificacionRepositoryMock.save).toHaveBeenCalled();
      expect(resultado).toMatchObject({
        id: "notificacion1",
        destinatario: usuarioDestinatario,
        remitente: usuarioRemitente,
        mensaje: "Turno confirmado",
        leida: false
      });
    });
  });

  describe("updateNotificacion", () => {
    test("marcar una notificación como leída", async () => {
      const notificacion = makeNotificacion();
      notificacionRepositoryMock.findByIdAndDestinatario.mockResolvedValue(notificacion);
      notificacionRepositoryMock.update.mockImplementation(async (n) => n);

      const resultado = await service.updateNotificacion(usuarioDestinatario, "notificacion1");

      expect(notificacionRepositoryMock.findByIdAndDestinatario)
        .toHaveBeenCalledWith("notificacion1", usuarioDestinatario);
      expect(notificacionRepositoryMock.update).toHaveBeenCalled();
      expect(resultado.leida).toBe(true);
      expect(resultado.fechaHoraLeida).not.toBeNull();
    });

    test("lanzar error si la notificación no existe", async () => {
      notificacionRepositoryMock.findByIdAndDestinatario.mockResolvedValue(null);

      await expect(
        service.updateNotificacion(usuarioDestinatario, "notificacionInexistente")
      ).rejects.toThrow(NotificacionNotFound);
    });
  });
});