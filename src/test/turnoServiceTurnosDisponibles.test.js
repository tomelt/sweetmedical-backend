// src/test/turnoServiceDisponibles.test.js
import { describe, it, expect, beforeEach } from '@jest/globals';
import TurnoService from '../services/turno.service.js';
import TurnoRepository from '../repositories/turno.repository.js';
import Turno from '../models/turno.model.js';
import EstadoTurno from '../models/estadoTurno.model.js';
import DiaSemana from '../models/diaSemana.model.js';
import Agenda from '../models/agenda.model.js';

describe('TurnoService.getTurnosDisponibles', () => {
    let service;
    let turnoRepository;

    // ─── Sedes ───
    const sedeCentro = {
        id: 1,
        esSede: (id) => id === 1
    };
    const sedeNorte = {
        id: 2,
        esSede: (id) => id === 2
    };

    // ─── Prácticas ───
    const consulta = {
        id: 10,
        getId: () => 10,
        getCosto: () => 1000,
        getDuracionTurnoEnMins: () => 30,
    };

    const ergometria = {
        id: 11,
        getId: () => 11,
        getCosto: () => 5000,
        getDuracionTurnoEnMins: () => 60,
    };

    // ─── Médicos ───
    const medico1 = {
        id: 1,
        getId: () => 1,
        sedes: [sedeCentro],
        disponibilidades: [{
            getDiaSemana: () => DiaSemana.LUNES,
            horaDesde: '09:00',
            horaHasta: '12:00',
            sede: sedeCentro,
        }],
        practicaPorId: (id) => {
            if (id === 10) return consulta;
            if (id === 11) return ergometria;
            return undefined;
        },
        practicasQueOfrece: () => [consulta, ergometria],
        atiendePractica: (p) => [10, 11].includes(p.getId()),
        mismoMedico: (otro) => otro.getId() === 1,
    };

    const medico2 = {
        id: 2,
        getId: () => 2,
        sedes: [sedeNorte],
        disponibilidades: [{
            getDiaSemana: () => DiaSemana.LUNES,
            horaDesde: '14:00',
            horaHasta: '15:00',
            sede: sedeNorte,
        }],
        practicaPorId: (id) => id === 10 ? consulta : undefined,
        practicasQueOfrece: () => [consulta],
        atiendePractica: (p) => p.getId() === 10,
        mismoMedico: (otro) => otro.getId() === 2,
    };

    // Lunes 4 de enero de 2027 (un lunes futuro)
    const lunes = new Date('2027-01-04T00:00:00');
    const finLunes = new Date('2027-01-04T23:59:59');

    beforeEach(() => {
        turnoRepository = new TurnoRepository([]);

        service = new TurnoService({
            turnoRepository,
            medicoService: {
                getById: (id) => Promise.resolve(id === 1 ? medico1 : medico2),
                getAll: () => Promise.resolve([medico1, medico2]),
            },
            pacienteService: { getById: () => Promise.resolve({}) },
            practicaService: {
                getById: (id) => Promise.resolve(id === 10 ? consulta : ergometria),
            },
            agenda: new Agenda(),
        });
    });

    it('devuelve slots para un médico y práctica específicos', () => {
        return service.getTurnosDisponibles({
            medicoId: 1,
            practicaId: 10,
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            // 3 horas (09:00-12:00) / 30min = 6 slots
            expect(turnos).toHaveLength(6);
            turnos.forEach(t => {
                expect(t.medico).toBe(medico1);
                expect(t.practica).toBe(consulta);
            });
        });
    });

    it('sin médico específico: devuelve slots de todos los médicos', () => {
        return service.getTurnosDisponibles({
            practicaId: 10,
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            // medico1: 09-12 → 6 slots
            // medico2: 14-15 → 2 slots
            expect(turnos).toHaveLength(8);
        });
    });

    it('sin práctica específica: devuelve slots de todas las prácticas que el médico ofrece', () => {
        return service.getTurnosDisponibles({
            medicoId: 1,
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            // medico1 ofrece consulta (30min, 6 slots) y ergometría (60min, 3 slots)
            expect(turnos).toHaveLength(9);

            const consultas = turnos.filter(t => t.practica === consulta);
            const ergometrias = turnos.filter(t => t.practica === ergometria);
            expect(consultas).toHaveLength(6);
            expect(ergometrias).toHaveLength(3);
        });
    });

    it('filtra por sede: solo devuelve slots de la sede pedida', () => {
        return service.getTurnosDisponibles({
            practicaId: 10,
            sedeId: 1,
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            // Solo medico1 atiende en sedeCentro
            expect(turnos).toHaveLength(6);
            turnos.forEach(t => expect(t.sede).toBe(sedeCentro));
        });
    });

    it('no devuelve slots que ya estén reservados', () => {
        const turnoReservado = new Turno(
            99, medico1, {},
            new Date('2027-01-04T10:00:00'),
            sedeCentro, consulta,
            EstadoTurno.RESERVADO,
        );
        turnoRepository.turnos.push(turnoReservado);

        return service.getTurnosDisponibles({
            medicoId: 1,
            practicaId: 10,
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            // 6 slots originales - 1 reservado = 5
            expect(turnos).toHaveLength(5);

            const horas = turnos.map(t => `${t.fechaYHora.getHours()}:${t.fechaYHora.getMinutes()}`);
            expect(horas).not.toContain('10:0');
        });
    });

    it('un turno reservado de duración mayor bloquea varios slots solapados', () => {
        // Ergometría reservada 10:00-11:00
        const ergometriaReservada = new Turno(
            99, medico1, {},
            new Date('2027-01-04T10:00:00'),
            sedeCentro, ergometria,
            EstadoTurno.RESERVADO,
        );
        turnoRepository.turnos.push(ergometriaReservada);

        return service.getTurnosDisponibles({
            medicoId: 1,
            practicaId: 10,
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            // Slots de consulta: 9:00, 9:30, 10:00, 10:30, 11:00, 11:30
            // La ergometría 10:00-11:00 bloquea 10:00 y 10:30
            // Quedan: 9:00, 9:30, 11:00, 11:30 → 4 slots
            expect(turnos).toHaveLength(4);
        });
    });

    it('si el médico no atiende la práctica pedida, devuelve lista vacía', () => {
        return service.getTurnosDisponibles({
            medicoId: 2,
            practicaId: 11,
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            expect(turnos).toHaveLength(0);
        });
    });

    it('un turno cancelado NO bloquea el slot', () => {
        const turnoCancelado = new Turno(
            99, medico1, {},
            new Date('2027-01-04T10:00:00'),
            sedeCentro, consulta,
            EstadoTurno.CANCELADO,
        );
        turnoRepository.turnos.push(turnoCancelado);

        return service.getTurnosDisponibles({
            medicoId: 1,
            practicaId: 10,
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            // El turno cancelado no debería bloquear nada → 6 slots completos
            expect(turnos).toHaveLength(6);
        });
    });
});