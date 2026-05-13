import { describe, it, expect } from '@jest/globals';
import Agenda from '../models/agenda.model.js';
import DiaSemana from '../models/diaSemana.model.js';

describe('Agenda', () => {
    const agenda = new Agenda();

    const practicaMock = {
        duracionTurnoEnMins: 30
    };

    const sedeMock = { _id: '1', nombre: 'Centro' };

    const medicoMock = {
        disponibilidades: [{
            diaSemana: DiaSemana.LUNES,
            horaDesde: '09:00',
            horaHasta: '12:00',
            sede: sedeMock
        }]
    };

    it('genera 6 turnos de 30min en una franja de 3 horas', () => {
        const lunes = new Date('2026-05-04T00:00:00');
        const finLunes = new Date('2026-05-04T23:59:59');

        const turnos = agenda.generarTurnos(practicaMock, medicoMock, lunes, finLunes);

        expect(turnos).toHaveLength(6);
    });

    it('no genera turnos si el médico no atiende ese día', () => {
        const domingo = new Date('2026-05-03T00:00:00');
        const finDomingo = new Date('2026-05-03T23:59:59');

        const turnos = agenda.generarTurnos(practicaMock, medicoMock, domingo, finDomingo);

        expect(turnos).toHaveLength(0);
    });

    it('los turnos arrancan a la hora de inicio de la franja', () => {
        const lunes = new Date('2026-05-04T00:00:00');
        const finLunes = new Date('2026-05-04T23:59:59');

        const turnos = agenda.generarTurnos(practicaMock, medicoMock, lunes, finLunes);

        expect(turnos[0].fechaHora.getHours()).toBe(9);
        expect(turnos[0].fechaHora.getMinutes()).toBe(0);
    });

    it('los turnos están separados por la duración de la práctica', () => {
        const lunes = new Date('2026-05-04T00:00:00');
        const finLunes = new Date('2026-05-04T23:59:59');

        const turnos = agenda.generarTurnos(practicaMock, medicoMock, lunes, finLunes);

        const diferenciaMs = turnos[1].fechaHora.getTime() - turnos[0].fechaHora.getTime();
        const diferenciaMin = diferenciaMs / (1000 * 60);

        expect(diferenciaMin).toBe(30);
    });

    it('no genera un turno que exceda la franja horaria', () => {
        const medicoFranjaImpar = {
            disponibilidades: [
                {
                    diaSemana: DiaSemana.LUNES,
                    horaDesde: '09:00',
                    horaHasta: '11:45',
                    sede: sedeMock
                }
            ]
        };

        const lunes = new Date('2026-05-04T00:00:00');
        const finLunes = new Date('2026-05-04T23:59:59');

        const turnos = agenda.generarTurnos(practicaMock, medicoFranjaImpar, lunes, finLunes);

        // 09:00, 09:30, 10:00, 10:30, 11:00 → el siguiente sería 11:30 que termina 12:00 (fuera)
        expect(turnos).toHaveLength(5);

        const ultimo = turnos[turnos.length - 1];
        expect(ultimo.fechaHora.getHours()).toBe(11);
        expect(ultimo.fechaHora.getMinutes()).toBe(0);
    });

    it('genera turnos para múltiples días', () => {
        const medicoVariasDisp = {
            disponibilidades: [
                {
                    diaSemana: DiaSemana.LUNES,
                    horaDesde: '09:00',
                    horaHasta: '10:00',
                    sede: sedeMock
                },
                {
                    diaSemana: DiaSemana.MARTES,
                    horaDesde: '14:00',
                    horaHasta: '15:00',
                    sede: sedeMock
                }
            ]
        };

        const lunes = new Date('2026-05-04T00:00:00');
        const martes = new Date('2026-05-05T23:59:59');

        const turnos = agenda.generarTurnos(practicaMock, medicoVariasDisp, lunes, martes);

        // Lunes: 09:00, 09:30 → 2 turnos
        // Martes: 14:00, 14:30 → 2 turnos
        expect(turnos).toHaveLength(4);
    });

    it('respeta la duración distinta según la práctica', () => {
        const practicaCorta = {
            duracionTurnoEnMins: 15
        };

        const lunes = new Date('2026-05-04T00:00:00');
        const finLunes = new Date('2026-05-04T23:59:59');

        const turnos = agenda.generarTurnos(practicaCorta, medicoMock, lunes, finLunes);

        // 3 horas con slots de 15min = 12 turnos
        expect(turnos).toHaveLength(12);
    });
});