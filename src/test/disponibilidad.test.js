import { jest, describe, test, expect, beforeEach } from '@jest/globals';
import MedicoService from "../services/medico.service.js";
import { MedicoNotFound } from "../errors/medico.errors.js";

describe("CRUD Disponibilidades", () => {
  let medicoRepositoryMock;
  let sedeServiceMock;
  let service;
  let medicoBase;

  beforeEach(() => {
    medicoRepositoryMock = {
      findMedicoById: jest.fn(),
      findAllDisponibilidades: jest.fn(),
      update: jest.fn(),
    };

    sedeServiceMock = {
      validarSede: jest.fn().mockResolvedValue({ _id: "sede123", nombre: "Sede Central" }),
    };

    service = new MedicoService({
      medicoRepository: medicoRepositoryMock,
      sedeService: sedeServiceMock,
    });

    medicoBase = {
      _id: "medico123",
      especialidades: [
        { _id: "esp123", nombre: "Traumatología", eliminado: false },
      ],
      practicas: [
        { _id: "prac123", codigo: "RX001", eliminado: false },
      ],
      disponibilidades: [
        {
          _id: "disp123",
          diaSemana: "Lunes",
          horaDesde: "08:00",
          horaHasta: "12:00",
          sede: "sede123",
        },
      ],
      agregarDisponibilidad: jest.fn(),
      eliminarDisponibilidad: jest.fn(),
      actualizarDisponibilidad: jest.fn(),
    };
  });


  describe("createDisponibilidad", () => {
    test("debería crear una disponibilidad correctamente", async () => {
      const data = { diaSemana: "Lunes", horaDesde: "08:00", horaHasta: "12:00", sedeId: "sede123" };
      const medicoGuardado = {
        ...medicoBase,
        disponibilidades: {
          at: jest.fn().mockReturnValue(medicoBase.disponibilidades[0]),
        },
      };

      medicoRepositoryMock.findMedicoById.mockResolvedValue(medicoBase);
      medicoRepositoryMock.update.mockResolvedValue(medicoGuardado);

      const resultado = await service.createDisponibilidad("medico123", data);

      expect(medicoRepositoryMock.findMedicoById).toHaveBeenCalledWith("medico123");
      expect(sedeServiceMock.validarSede).toHaveBeenCalledWith("sede123");
      expect(medicoBase.agregarDisponibilidad).toHaveBeenCalled();
      expect(medicoRepositoryMock.update).toHaveBeenCalledWith(medicoBase);
      expect(resultado).toBeDefined();
    });

    test("debería lanzar MedicoNotFound si el médico no existe", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue(null);

      await expect(
        service.createDisponibilidad("idInexistente", {
          diaSemana: "Lunes",
          horaDesde: "08:00",
          horaHasta: "12:00",
          sedeId: "sede123",
        })
      ).rejects.toThrow(MedicoNotFound);

      expect(medicoRepositoryMock.update).not.toHaveBeenCalled();
    });
  });


  describe("findAllDisponibilidades", () => {
    
    test("debería devolver todas las disponibilidades sin filtros", async () => {
      medicoRepositoryMock.findAllDisponibilidades.mockResolvedValue(medicoBase);

      const resultado = await service.findAllDisponibilidades("medico123");

      expect(medicoRepositoryMock.findAllDisponibilidades).toHaveBeenCalledWith("medico123");
      expect(resultado).toEqual(medicoBase.disponibilidades);
    });

    test("debería lanzar MedicoNotFound si el médico no existe", async () => {
      medicoRepositoryMock.findAllDisponibilidades.mockResolvedValue(null);

      await expect(service.findAllDisponibilidades("idInexistente"))
        .rejects
        .toThrow(MedicoNotFound);
    });

    test("debería devolver disponibilidades si tiene la especialidad", async () => {
      medicoRepositoryMock.findAllDisponibilidades.mockResolvedValue(medicoBase);

      const resultado = await service.findAllDisponibilidades("medico123", {
        especialidad: "esp123",
      });

      expect(resultado).toEqual(medicoBase.disponibilidades);
    });

    test("debería devolver vacío si la especialidad no pertenece al médico", async () => {
      medicoRepositoryMock.findAllDisponibilidades.mockResolvedValue(medicoBase);

      const resultado = await service.findAllDisponibilidades("medico123", {
        especialidad: "espInexistente",
      });

      expect(resultado).toEqual([]);
    });

    test("debería devolver vacío si la especialidad está eliminada", async () => {
      const medicoConEspEliminada = {
        ...medicoBase,
        especialidades: [
          { _id: "esp123", nombre: "Traumatología", eliminado: true },
        ],
      };
      medicoRepositoryMock.findAllDisponibilidades.mockResolvedValue(medicoConEspEliminada);

      const resultado = await service.findAllDisponibilidades("medico123", {
        especialidad: "esp123",
      });

      expect(resultado).toEqual([]);
    });

    test("debería devolver disponibilidades si tiene la práctica", async () => {
      medicoRepositoryMock.findAllDisponibilidades.mockResolvedValue(medicoBase);

      const resultado = await service.findAllDisponibilidades("medico123", {
        practica: "prac123",
      });

      expect(resultado).toEqual(medicoBase.disponibilidades);
    });

    test("debería devolver vacío si la práctica no pertenece al médico", async () => {
      medicoRepositoryMock.findAllDisponibilidades.mockResolvedValue(medicoBase);

      const resultado = await service.findAllDisponibilidades("medico123", {
        practica: "pracInexistente",
      });

      expect(resultado).toEqual([]);
    });

    test("debería devolver vacío si la práctica está eliminada", async () => {
      const medicoConPracEliminada = {
        ...medicoBase,
        practicas: [
          { _id: "prac123", codigo: "RX001", eliminado: true },
        ],
      };
      medicoRepositoryMock.findAllDisponibilidades.mockResolvedValue(medicoConPracEliminada);

      const resultado = await service.findAllDisponibilidades("medico123", {
        practica: "prac123",
      });

      expect(resultado).toEqual([]);
    });
  });


  describe("updateDisponibilidad", () => {
    test("debería actualizar una disponibilidad", async () => {
      const dispActualizada = {
        _id: "disp123",
        diaSemana: "Lunes",
        horaDesde: "09:00",
        horaHasta: "14:00",
      };
      const medicoGuardado = {
        ...medicoBase,
        disponibilidades: {
          id: jest.fn().mockReturnValue(dispActualizada),
        },
      };

      medicoRepositoryMock.findMedicoById.mockResolvedValue(medicoBase);
      medicoRepositoryMock.update.mockResolvedValue(medicoGuardado);

      const resultado = await service.updateDisponibilidad(
        "medico123",
        "disp123",
        { horaDesde: "09:00", horaHasta: "14:00" }
      );

      expect(medicoBase.actualizarDisponibilidad).toHaveBeenCalledWith("disp123", {
        horaDesde: "09:00",
        horaHasta: "14:00",
      });
      expect(resultado.horaDesde).toBe("09:00");
      expect(resultado.horaHasta).toBe("14:00");
    });

    test("debería lanzar MedicoNotFound si el médico no existe", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue(null);

      await expect(
        service.updateDisponibilidad("idInexistente", "disp123", { horaDesde: "10:00" })
      ).rejects.toThrow(MedicoNotFound);
    });
  });


  describe("deleteDisponibilidad", () => {
    test("debería eliminar una disponibilidad", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue(medicoBase);
      medicoRepositoryMock.update.mockResolvedValue(medicoBase);

      await service.deleteDisponibilidad("medico123", "disp123");

      expect(medicoBase.eliminarDisponibilidad).toHaveBeenCalledWith("disp123");
      expect(medicoRepositoryMock.update).toHaveBeenCalledWith(medicoBase);
    });

    test("debería lanzar MedicoNotFound si el médico no existe", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue(null);

      await expect(service.deleteDisponibilidad("idInexistente", "disp123"))
        .rejects
        .toThrow(MedicoNotFound);

      expect(medicoRepositoryMock.update).not.toHaveBeenCalled();
    });
  });
});