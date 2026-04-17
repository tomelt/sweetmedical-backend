import Paciente from "../models/paciente"
import Turno from "../models/turno"

class turnoRepository{
    constructor(){
        this.turnos = [
            new Turno(0, new Medico(), new Paciente(), new Date("2025-07-15T10:30:00"), new Sede(), new Practica(), new EstadoTurno(), [], 123),//anterior
            new Turno(1, new Medico(), new Paciente(), new Date("2026-07-15T10:30:00"), new Sede(), new Practica(), new EstadoTurno(), [], 124),//futuro
            new Turno(2, new Medico(), new Paciente(), new Date(), new Sede(), new Practica(), new EstadoTurno(), [], 12355),//mismaFecha
        ]
    }
}
