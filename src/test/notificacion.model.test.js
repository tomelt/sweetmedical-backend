import { describe, test, expect } from "@jest/globals";
import { Notificacion } from "../models/notificacion.model.js";

describe("Notificacion dominio", () => {
  test("se crea como no leída por defecto", () => {
    const notificacion = new Notificacion(
      "usuarioDestinatariogiId",
      "usuarioRemitenteId",
      "Turno confirmado"
    )

    expect(notificacion.destinatario).toBe("usuarioDestinatarioId")
    expect(notificacion.remitente).toBe("usuarioRemitenteId")
    expect(notificacion.mensaje).toBe("Turno confirmado")
    expect(notificacion.leida).toBe(false)
     expect(notificacion.fechaHoraCreacion).toBeInstanceOf(Date)
    expect(notificacion.fechaHoraLeida).toBeNull()
  })

  test("marcarComoLeida cambia leida a true y guarda fechaHoraLeida", () => {
    const notificacion = new Notificacion(
      "usuarioDestinatarioId",
      "usuarioRemitenteId",
      "Turno confirmado"
    );

    notificacion.marcarComoLeida()
    expect(notificacion.leida).toBe(true)
    expect(notificacion.fechaHoraLeida).toBeInstanceOf(Date)
  })

})