import Paciente from "../models/paciente.model.js";
import Turno from "../models/turno.model.js";
import EstadoTurno from "../models/estadoTurno.model.js";
import Sede from "../models/sede.model.js";
import Practica from "../models/practica.model.js";
import { TurnoNotFound } from "../errors/turno.errors.js";
import  Medico from "../models/medico.model.js";

export default class TurnoRepository{
    constructor(){
        this.turnos = [
            new Turno(1, new Medico(), new Paciente(), new Date("2025-07-15T10:30:00"),
             new Sede(), new Practica(1, "asd", "PRACTICA 1", 15, 1650), EstadoTurno.REALIZADO, [], 123),//anterior
            new Turno(2, new Medico(), new Paciente(), new Date("2026-07-15T10:30:00"),
             new Sede(), new Practica(2, "dsa", "PRACTICA 2", 20, 1500), EstadoTurno.CONFIRMADO, [], 124),//futuro
            new Turno(3, new Medico(), new Paciente(), new Date(),
             new Sede(), new Practica(3, "ASDASD", "PRACTICA 3", 25, 1400), EstadoTurno.CONFIRMADO, [], 12355),//mismaFecha
            
        ]
        this.nextId = 4
    }

    static instance() {
        this._instance ||= new this();
        return this._instance;
    }

    findById(id) {
        const turno = this.turnos.find(t => t.id === id);
        if (!turno) return Promise.reject(new TurnoNotFound(id));
        return Promise.resolve(turno);
    }

    findByMedicoAndFechaBetween(idMedico, fechaDesde, fechaHasta) {
        const turnos = this.turnos.filter(t => 
            t.getMedico().getId() === idMedico 
            && t.estaEntre(fechaDesde, fechaHasta)
            && t.estadoTurno !== EstadoTurno.CANCELADO
        );
        return Promise.resolve(turnos);
    }

    save(turno) {
        if (turno.getId() != null) {

            const index = this.turnos.findIndex(t => t.id === turno.getId());
            if (index === -1) return Promise.reject(new TurnoNotFound(turno.getId()));

            this.turnos[index] = turno;
            return Promise.resolve(turno);
        }

        const turnoNuevo = new Turno(
            this.nextId,
            turno.getMedico(),
            turno.getPaciente(),
            turno.getFecha(),
            turno.getSede(),
            turno.getPractica(),
            turno.estadoTurno,
            turno.historialEstados,
            turno.getCosto()
        );
        this.turnos.push(turnoNuevo);
        this.nextId++;
        return Promise.resolve(turnoNuevo);
    }
}
