import { jest, describe, test, expect, beforeEach } from '@jest/globals';
import MedicoService from "../services/medico.service.js"

describe("MedicoService Tests", () => {
  let medicoRepositoryMock;
  let practicaServiceMock;
  let especialidadServiceMock;
  let service;

  beforeEach(() => {
    medicoRepositoryMock = {
      findMedicoById: jest.fn(),
      addPractica: jest.fn(),
      addEspecialidad: jest.fn(),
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
      especialidadService: especialidadServiceMock
    });
  });

  describe("createPractica", () => {
    test("debería agregar práctica correctamente", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue({
        _id: "1",
        practicas: [],
        especialidades: [
          { especialidad: { _id: "esp1" }, eliminado: false },
        ],
      });
      practicaServiceMock.findPractica.mockResolvedValue({ _id: "p1", nombre: "Consulta" });
      medicoRepositoryMock.addPractica.mockResolvedValue({
        practicas: [{ _id: "p1", nombre: "Consulta" }]
      });

      const result = await service.createPractica("1", {
        practicaId: "p1",
        especialidadId: "esp1",
        duracionTurnoEnMins: 30,
        costo: 5000,
        codigo: "AAA"
      });

      expect(result.practicas).toHaveLength(1);
    });
  });

  describe("createEspecialidad", () => {
    test("debería agregar una especialidad correctamente", async () => {
      medicoRepositoryMock.findMedicoById.mockResolvedValue({ _id: "1", especialidades: [] });
      especialidadServiceMock.findEspecialidad.mockResolvedValue({ _id: "12", nombre: "Esp1" });
      medicoRepositoryMock.addEspecialidad.mockResolvedValue({
        especialidades: [{ _id: "12", nombre: "Esp1" }]
      });

      const result = await service.createEspecialidad("1", "12");
      
      expect(result.especialidades).toHaveLength(1);
    });
  });
});