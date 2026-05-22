import { describe, it, expect, beforeEach } from '@jest/globals';
import TurnoService from '../services/turno.service.js';
import Turno from '../models/turno.model.js';
import EstadoTurno from '../models/estadoTurno.model.js';
import DiaSemana from '../models/diaSemana.model.js';
import Agenda from '../models/agenda.model.js';

describe('TurnoService.getTurnosDisponibles', () => {
    let service;
    let turnosReservados;
    let turnoRepository;
    let medicoRepository;

    const sedeCentro = {
        _id: '1',
        id: '1',
        esSede: (id) => id === '1' || id === 1,
    };
    const sedeNorte = {
        _id: '2',
        id: '2',
        esSede: (id) => id === '2' || id === 2,
    };

    const consulta = {
        _id: '10',
        id: '10',
        duracionTurnoEnMins: 30,
        costo: 1000,
        getDuracionTurnoEnMins: () => 30,
    };

    const ergometria = {
        _id: '11',
        id: '11',
        duracionTurnoEnMins: 60,
        costo: 5000,
        getDuracionTurnoEnMins: () => 60,
    };

    const medico1 = {
        _id: '1',
        id: '1',
        sedes: [sedeCentro],
        disponibilidades: [{
            diaSemana: DiaSemana.LUNES,
            horaDesde: '09:00',
            horaHasta: '12:00',
            sede: sedeCentro,
        }],
        practicaPorId: (id) => {
            if (id === '10' || id === 10) return consulta;
            if (id === '11' || id === 11) return ergometria;
            return undefined;
        },
        practicasQueOfrece: () => [consulta, ergometria],
        mismoMedico: (otro) => (otro._id ?? otro.id) === '1',
    };

    const medico2 = {
        _id: '2',
        id: '2',
        sedes: [sedeNorte],
        disponibilidades: [{
            diaSemana: DiaSemana.LUNES,
            horaDesde: '14:00',
            horaHasta: '15:00',
            sede: sedeNorte,
        }],
        practicaPorId: (id) => (id === '10' || id === 10) ? consulta : undefined,
        practicasQueOfrece: () => [consulta],
        mismoMedico: (otro) => (otro._id ?? otro.id) === '2',
    };

    const lunes = new Date('2027-01-04T00:00:00');
    const finLunes = new Date('2027-01-04T23:59:59');

    beforeEach(() => {
        turnosReservados = [];

        turnoRepository = {
            findByActivoAndSolapadoCon: (turno) => {
                const solapados = turnosReservados.filter(t =>
                    t.activo() && turno.solapadoCon(t)
                );
                return Promise.resolve(solapados);
            },
            findById: (id) => {
                const t = turnosReservados.find(x => x.id === id);
                return Promise.resolve(t ?? null);
            },
            create: (turno) => Promise.resolve(turno),
            save: (turno) => Promise.resolve(turno),
        };

        medicoRepository = {
            findMedicoById: (id) => {
                const m = (id === '1' || id === 1) ? medico1
                    : (id === '2' || id === 2) ? medico2
                        : null;
                return Promise.resolve(m);
            },
            findAll: () => Promise.resolve([medico1, medico2]),
        };

        service = new TurnoService({
            turnoRepository,
            medicoRepository,
            pacienteRepository: { findById: () => Promise.resolve({}) },
            practicaService: {
                findPractica: (id) => Promise.resolve((id === '10' || id === 10) ? consulta : ergometria),
            },
            agenda: new Agenda(),
            usuarioRepository: { findById: () => Promise.resolve({}) },
        });
    });

    it('devuelve slots para un médico y práctica específicos', () => {
        return service.getTurnosDisponibles({
            medicoId: '1',
            practicaId: '10',
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            expect(turnos).toHaveLength(6);
            turnos.forEach(t => {
                expect(t.medico).toBe(medico1);
                expect(t.practica).toBe(consulta);
            });
        });
    });

    it('sin médico específico: devuelve slots de todos los médicos', () => {
        return service.getTurnosDisponibles({
            practicaId: '10',
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            expect(turnos).toHaveLength(8);
        });
    });

    it('sin práctica específica: devuelve slots de todas las prácticas que el médico ofrece', () => {
        return service.getTurnosDisponibles({
            medicoId: '1',
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            expect(turnos).toHaveLength(9);

            const consultas = turnos.filter(t => t.practica === consulta);
            const ergometrias = turnos.filter(t => t.practica === ergometria);
            expect(consultas).toHaveLength(6);
            expect(ergometrias).toHaveLength(3);
        });
    });

    it('filtra por sede: solo devuelve slots de la sede pedida', () => {
        return service.getTurnosDisponibles({
            practicaId: '10',
            sedeId: '1',
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            expect(turnos).toHaveLength(6);
            turnos.forEach(t => expect(t.sede).toBe(sedeCentro));
        });
    });

    it('no devuelve slots que ya estén reservados', () => {
        const turnoReservado = new Turno(
            '99', medico1, {},
            new Date('2027-01-04T10:00:00'),
            sedeCentro, consulta,
            EstadoTurno.RESERVADO,
        );
        turnosReservados.push(turnoReservado);

        return service.getTurnosDisponibles({
            medicoId: '1',
            practicaId: '10',
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            expect(turnos).toHaveLength(5);

            const horas = turnos.map(t => `${t.fechaYHora.getHours()}:${t.fechaYHora.getMinutes()}`);
            expect(horas).not.toContain('10:0');
        });
    });

    it('un turno reservado de duración mayor bloquea varios slots solapados', () => {
        const ergometriaReservada = new Turno(
            '99', medico1, {},
            new Date('2027-01-04T10:00:00'),
            sedeCentro, ergometria,
            EstadoTurno.RESERVADO,
        );
        turnosReservados.push(ergometriaReservada);

        return service.getTurnosDisponibles({
            medicoId: '1',
            practicaId: '10',
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            expect(turnos).toHaveLength(4);
        });
    });

    it('si el médico no atiende la práctica pedida, devuelve lista vacía', () => {
        return service.getTurnosDisponibles({
            medicoId: '2',
            practicaId: '11',
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            expect(turnos).toHaveLength(0);
        });
    });

    it('un turno cancelado NO bloquea el slot', () => {
        const turnoCancelado = new Turno(
            '99', medico1, {},
            new Date('2027-01-04T10:00:00'),
            sedeCentro, consulta,
            EstadoTurno.CANCELADO,
        );
        turnosReservados.push(turnoCancelado);

        return service.getTurnosDisponibles({
            medicoId: '1',
            practicaId: '10',
            fechaDesde: lunes,
            fechaHasta: finLunes,
        }).then(turnos => {
            expect(turnos).toHaveLength(6);
        });
    });
});