import { describe, it, expect } from '@jest/globals';
import Turno from '../models/turno.model.js';
import EstadoTurno from '../models/estadoTurno.model.js';

describe('Turno', () => {
    const medicoMock = {
        id: 1,
        getId: () => 1,
        mismoMedico: (otro) => otro.getId() === 1
    };
    const practicaMock = {
        id: 1,
        duracionTurnoEnMins: 30,
        getDuracionTurnoEnMins: () => 30
    };
    const sedeMock = { id: 1 };

    it('no se puede cancelar con menos de 1 hora de anticipación', () => {
        const dentroDeMediaHora = new Date(Date.now() + 30 * 60 * 1000);
        const turno = new Turno(1, medicoMock, null, dentroDeMediaHora, sedeMock, practicaMock);
        turno.actualizarEstado(EstadoTurno.RESERVADO, null, 'reserva');

        expect(() => turno.actualizarEstado(EstadoTurno.CANCELADO, null, 'cambio'))
            .toThrow();
    });

    it('detecta solapamiento con otro turno del mismo médico', () => {
        const fecha = new Date('2026-05-01T10:00:00');
        const fechaSolapada = new Date('2026-05-01T10:15:00');

        const t1 = new Turno(1, medicoMock, null, fecha, sedeMock, practicaMock);
        const t2 = new Turno(2, medicoMock, null, fechaSolapada, sedeMock, practicaMock);

        expect(t1.solapadoCon(t2)).toBe(true);
    });


});