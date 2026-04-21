import app from "../app.js";
import supertest from "supertest";
import { describe, expect, test, beforeEach } from "@jest/globals";

describe("Disponibilidad Router", () => {
  let idDisponibilidad;
  let request;

  beforeEach(() => {
    request = supertest(app);
  });

  describe("POST", () => {
    test("Si le mando una disponibilidad valida la crea para el medico con id 1", () => {
      return request
        .post("/medicos/1/disponibilidades")
        .send({
          diaSemana: "LUNES",
          horaDesde: "09:00",
          horaHasta: "12:00",
          sede: { id: 1, nombre: "sede1", direccion: "dir1" },
        })
        .then((res) => {
          expect(res.status).toBe(201);
          expect(res.body).toHaveProperty("id");
          expect(res.body.diaSemana).toBe("LUNES");
          expect(res.body.horaDesde).toBe("09:00");
          expect(res.body.horaHasta).toBe("12:00");
          expect(res.body.sede.id).toBe(1);
          expect(res.body.sede.nombre).toBe("sede1");
          expect(res.body.sede.direccion).toBe("dir1");
          idDisponibilidad = res.body.id; // ← guardás el id real
        });
    });
  });

  describe("GET", () => {
    test("Si hay disponibilidades me da la lista", () => {
      return request.get("/medicos/1/disponibilidades").then((res) => {
        expect(res.status).toBe(200);
        expect(res.body[0]).toHaveProperty("id");
        expect(res.body[0].diaSemana).toBe("LUNES");
        expect(res.body[0].horaDesde).toBe("09:00");
        expect(res.body[0].horaHasta).toBe("12:00");
        expect(res.body[0].sede.id).toBe(1);
        expect(res.body[0].sede.nombre).toBe("sede1");
        expect(res.body[0].sede.direccion).toBe("dir1");
      });
    });
  });

  describe("PUT", () => {
    test("Si le mando datos validos actualiza la disponibilidad", () => {
      return request
        .put(`/medicos/1/disponibilidades/${idDisponibilidad}`) // ← usa idDisponibilidad
        .send({
          diaSemana: "LUNES",
          horaDesde: "18:00",
          horaHasta: "19:00",
          sede: { id: 1, nombre: "tralalelo", direccion: "tralaleritos" },
        })
        .then((res) => {
          expect(res.status).toBe(200);
          expect(res.body.diaSemana).toBe("LUNES");
          expect(res.body.horaDesde).toBe("18:00");
          expect(res.body.horaHasta).toBe("19:00");
          expect(res.body.sede.id).toBe(1);
          expect(res.body.sede.nombre).toBe("tralalelo");
          expect(res.body.sede.direccion).toBe("tralaleritos");
        });
    });
  });

  describe("DELETE", () => {
    test("Si le mando un id valido deberia darme un codigo 204", () => {
      return request
        .delete(`/medicos/1/disponibilidades/${idDisponibilidad}`) // ← usa idDisponibilidad
        .then((res) => {
          expect(res.status).toBe(204);
        });
    });
  });
});
