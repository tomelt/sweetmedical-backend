import { z } from "zod";

export const EstadoTurno = Object.freeze({
  DISPONIBLE: "DISPONIBLE",
  RESERVADO: "RESERVADO",
  CONFIRMADO: "CONFIRMADO",
  CANCELADO: "CANCELADO",
  REALIZADO: "REALIZADO"
});

export const EstadoTurnoSchema = z.enum(
  Object.values(EstadoTurno)
);