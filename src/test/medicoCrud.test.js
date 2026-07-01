import { jest, describe, test, expect, beforeEach } from '@jest/globals';
import MedicoService from "../services/medico.service.js";
import { MedicoNotFound } from "../errors/medico.errors.js";

describe("CRUD Médicos", () => {
  let medicoRepositoryMock;
  let practicaServiceMock;
  let especialidadServiceMock;
  let service;

  beforeEach(() => {
    medicoRepositoryMock = {
      create: jest.fn(),
      delete: jest.fn(),
      findMedicoById: jest.fn(),
      findByMatricula: jest.fn(),
      update: jest.fn(),
      addEspecialidad: jest.fn(),
      deleteEspecialidad: jest.fn(),
      deletePracticasByEspecialidad: jest.fn(),
      addPractica: jest.fn(),
      updatePractica: jest.fn(),
      deletePractica: jest.fn(),
      findAllDisponibilidades: jest.fn(),
    };

    practicaServiceMock = {
      findPractica: jest.fn(),
    };

    especialidadServiceMock = {
      findEspecialidad: jest.fn(),
    };

    service = new MedicoService({
      medicoRepository: medicoRepositoryMock,
      practicaService: practicaServiceMock,
      especialidadService: especialidadServiceMock,
    });
  });

  describe("create", () => {
    test("debería crear un médico correctamente", async () => {
      const medicoData = { nombre: "Dr. Garcia", apellido: "López", matricula: "MP12345" };
      const medicoCreado = { _id: "medico123", ...medicoData };

      medicoRepositoryMock.findByMatricula.mockResolvedValue(null);
      medicoRepositoryMock.create.mockResolvedValue(medicoCreado);

      const resultado = await service.create(medicoData);

      expect(resultado).toEqual(medicoCreado);
      expect(resultado.nombre).toBe("Dr. Garcia");
    });
  });

  describe("delete", () => {
    test("debería eliminar un médico existente", async () => {
      const medico = { _id: "medico123", nombre: "Dr. Garcia" };

      medicoRepositoryMock.findMedicoById.mockResolvedValue(medico);
      medicoRepositoryMock.delete.mockResolvedValue(medico);

      await service.delete("medico123");

      expect(medicoRepositoryMock.delete).toHaveBeenCalledWith("medico123");
    });

    test("debería lanzar MedicoNotFound si no existe", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue(null);

      await expect(service.delete("idInexistente"))
        .rejects
        .toThrow(MedicoNotFound);
    });
  });

  describe("createEspecialidad", () => {
    test("debería agregar una especialidad correctamente", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue({ _id: "medico123", especialidades: [] });
      especialidadServiceMock.findEspecialidad.mockResolvedValue({ _id: "esp123", nombre: "Cardiología" });
      medicoRepositoryMock.addEspecialidad.mockResolvedValue({
        especialidades: [{ _id: "esp123", nombre: "Cardiología" }],
      });

      const resultado = await service.createEspecialidad("medico123", "esp123");

      expect(resultado.especialidades).toHaveLength(1);
      expect(resultado.especialidades[0].nombre).toBe("Cardiología");
    });

    test("debería lanzar MedicoNotFound si el médico no existe", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue(null);

      await expect(service.createEspecialidad("idInexistente", "esp123"))
        .rejects
        .toThrow(MedicoNotFound);
    });
  });

  describe("deleteEspecialidad", () => {
    test("debería eliminar (soft delete) una especialidad", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue({ _id: "medico123" });
      medicoRepositoryMock.deleteEspecialidad.mockResolvedValue({
        especialidades: [{ _id: "esp123", nombre: "Cardiología", eliminado: true }],
      });
      medicoRepositoryMock.deletePracticasByEspecialidad.mockResolvedValue({
        especialidades: [{ _id: "esp123", nombre: "Cardiología", eliminado: true }],
      });

      const resultado = await service.deleteEspecialidad("medico123", "esp123");

      expect(medicoRepositoryMock.deleteEspecialidad).toHaveBeenCalledWith("medico123", "esp123");
      expect(medicoRepositoryMock.deletePracticasByEspecialidad).toHaveBeenCalledWith("medico123", "esp123");
      expect(resultado.especialidades[0].eliminado).toBe(true);
    });
  });

  describe("createPractica", () => {
    test("debería agregar una práctica correctamente", async () => {

      medicoRepositoryMock.findMedicoById.mockResolvedValue({
        _id: "medico123",
        practicas: [],
        especialidades: [
          { especialidad: { _id: "esp123" }, eliminado: false },
        ],
      });
      practicaServiceMock.findPractica.mockResolvedValue({ _id: "prac123", nombre: "Radiografía" });
      medicoRepositoryMock.addPractica.mockResolvedValue({
        practicas: [{ _id: "prac123", nombre: "Radiografía", duracionTurnoEnMins: 30, costo: 5000 }],
      });

      const resultado = await service.createPractica("medico123", {
        practicaId: "prac123",
        especialidadId: "esp123",
        duracionTurnoEnMins: 30,
        costo: 5000,
        codigo: "RX001",
      });

      expect(resultado.practicas).toHaveLength(1);
      expect(resultado.practicas[0].nombre).toBe("Radiografía");
    });

    test("debería lanzar MedicoNotFound si el médico no existe", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue(null);

      await expect(service.createPractica("idInexistente", { practicaId: "prac123" }))
        .rejects
        .toThrow(MedicoNotFound);
    });
  });

  describe("updatePractica", () => {
    test("debería actualizar una práctica", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue({
        _id: "medico123",
        practicas: [{ _id: "prac123", toString() { return "prac123"; } }],
      });
      medicoRepositoryMock.updatePractica.mockResolvedValue({
        practicas: [{ _id: "prac123", costo: 7500 }],
      });

      const resultado = await service.updatePractica("medico123", "prac123", { costo: 7500 });

      expect(medicoRepositoryMock.updatePractica).toHaveBeenCalledWith("medico123", "prac123", { costo: 7500 });
      expect(resultado.practicas[0].costo).toBe(7500);
    });
  });

  describe("deletePractica", () => {
    test("debería eliminar (soft delete) una práctica", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue({
        _id: "medico123",
        practicas: [{ _id: "prac123", toString() { return "prac123"; } }],
      });
      medicoRepositoryMock.deletePractica.mockResolvedValue({
        practicas: [{ _id: "prac123", eliminado: true }],
      });

      const resultado = await service.deletePractica("medico123", "prac123");

      expect(medicoRepositoryMock.deletePractica).toHaveBeenCalledWith("medico123", "prac123");
      expect(resultado.practicas[0].eliminado).toBe(true);
    });
  });
});