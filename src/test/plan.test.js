import { jest, describe, test, expect, beforeEach } from '@jest/globals';
import PlanService from '../services/plan.service.js';
import { PlanNotFound } from '../errors/plan.errors.js';

describe('CRUD Planes', () => {
    let mockPlanRepository;
    let service;

    beforeEach(() => {
        mockPlanRepository = {
            findAll: jest.fn(),
            findById: jest.fn(),
            create: jest.fn(),
            delete: jest.fn(),
        };

        service = new PlanService({ planRepository: mockPlanRepository });
    });

    describe('findAll', () => {
        test('debería retornar todos los planes', async () => {
            const planes = [
                { _id: 'plan1', nombre: 'Plan Basic', obraSocial: { nombre: 'OSDE' } },
                { _id: 'plan2', nombre: 'Plan Full', obraSocial: { nombre: 'OSDE' } },
            ];
            mockPlanRepository.findAll.mockResolvedValue(planes);

            const resultado = await service.findAll();

            expect(mockPlanRepository.findAll).toHaveBeenCalled();
            expect(resultado).toEqual(planes);
        });
    });

    describe('findById', () => {
        test('debería retornar el plan si existe', async () => {
            const plan = { _id: 'plan1', nombre: 'Plan Basic', obraSocial: { nombre: 'OSDE' } };
            mockPlanRepository.findById.mockResolvedValue(plan);

            const resultado = await service.findById('plan1');

            expect(mockPlanRepository.findById).toHaveBeenCalledWith('plan1');
            expect(resultado).toEqual(plan);
        });

        test('debería lanzar PlanNotFound si el plan no existe', async () => {
            mockPlanRepository.findById.mockResolvedValue(null);

            await expect(service.findById('idInexistente'))
                .rejects
                .toThrow(PlanNotFound);
        });
    });

    describe('create', () => {
        test('debería crear un plan correctamente', async () => {
            const data = { nombre: 'Plan Basic', obraSocial: 'obraSocial1', coberturas: [] };
            const planCreado = { _id: 'plan1', ...data };
            mockPlanRepository.create.mockResolvedValue(planCreado);

            const resultado = await service.create(data);

            expect(mockPlanRepository.create).toHaveBeenCalledWith(data);
            expect(resultado).toEqual(planCreado);
        });
    });

    describe('delete', () => {
        test('debería eliminar un plan existente', async () => {
            const plan = { _id: 'plan1', nombre: 'Plan Basic' };
            mockPlanRepository.findById.mockResolvedValue(plan);
            mockPlanRepository.delete.mockResolvedValue(plan);

            await service.delete('plan1');

            expect(mockPlanRepository.findById).toHaveBeenCalledWith('plan1');
            expect(mockPlanRepository.delete).toHaveBeenCalledWith('plan1');
        });

        test('debería lanzar PlanNotFound si el plan no existe', async () => {
            mockPlanRepository.findById.mockResolvedValue(null);

            await expect(service.delete('idInexistente'))
                .rejects
                .toThrow(PlanNotFound);

            expect(mockPlanRepository.delete).not.toHaveBeenCalled();
        });
    });
});
