import { jest, describe, test, expect, beforeEach } from '@jest/globals';
import SedeService from "../services/sede.service.js";
import { SedeNotFound } from "../errors/medico.errors.js";

describe("CRUD Sedes", () => {
  let mockSedeRepository;
  let service;

  beforeEach(() => {
    mockSedeRepository = {
      create: jest.fn(),
      delete: jest.fn(),
      findById: jest.fn(),
    };

    service = new SedeService({ sedeRepository: mockSedeRepository });
  });

  describe("create", () => {
    test("debería crear una sede correctamente", async () => {
      const sedeData = { nombre: "Sede Central", direccion: "Av. Corrientes 1234" };
      const sedeCreada = { _id: "sede123", ...sedeData };

      mockSedeRepository.create.mockResolvedValue(sedeCreada);

      const resultado = await service.create(sedeData);

      expect(mockSedeRepository.create).toHaveBeenCalledWith(sedeData);
      expect(resultado).toEqual(sedeCreada);
      expect(resultado.nombre).toBe("Sede Central");
    });
  });

  describe("delete", () => {
    test("debería eliminar una sede existente", async () => {
      const sede = { _id: "sede123", nombre: "Sede Central" };

      mockSedeRepository.findById.mockResolvedValue(sede);
      mockSedeRepository.delete.mockResolvedValue(sede);

      await service.delete("sede123");

      expect(mockSedeRepository.findById).toHaveBeenCalledWith("sede123");
      expect(mockSedeRepository.delete).toHaveBeenCalledWith("sede123");
    });

    test("debería lanzar SedeNotFound si la sede no existe", async () => {
      mockSedeRepository.findById.mockResolvedValue(null);

      await expect(service.delete("idInexistente"))
        .rejects
        .toThrow(SedeNotFound);

      expect(mockSedeRepository.delete).not.toHaveBeenCalled();
    });
  });

  describe("validarSede", () => {
    test("debería retornar la sede si existe", async () => {
      const sede = { _id: "sede123", nombre: "Sede Central" };
      mockSedeRepository.findById.mockResolvedValue(sede);

      const resultado = await service.validarSede("sede123");

      expect(resultado).toEqual(sede);
    });

    test("debería lanzar SedeNotFound si no existe", async () => {
      mockSedeRepository.findById.mockResolvedValue(null);

      await expect(service.validarSede("idInexistente"))
        .rejects
        .toThrow(SedeNotFound);
    });
  });
});