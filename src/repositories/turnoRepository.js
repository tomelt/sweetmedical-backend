import { EstadoTurno } from "../models/estadoTurno"
import Paciente from "../models/paciente"
import { Turno } from "../models/turno"

class turnoRepository{
    constructor(){
        this.turnos = [
            new Turno(0, new Medico(), new Paciente(), new Date("2025-07-15T10:30:00"), new Sede(), new Practica(), EstadoTurno.REALIZADO, [], 123),//anterior
            new Turno(1, new Medico(), new Paciente(), new Date("2026-07-15T10:30:00"), new Sede(), new Practica(), EstadoTurno.RESERVADO, [], 124),//futuro
            new Turno(2, new Medico(), new Paciente(), new Date(), new Sede(), new Practica(), EstadoTurno.CONFIRMADO, [], 12355),//mismaFecha
        ]
        this.nextId = 3
    }


    //Meto promesas???

    validarId(id){
        if (!Number.isInteger(id) || id <= 0) {
            // excepcion
        }
    }

    getTurno(id){
        this.validarId(id)
        turno = this.turnos.find(turno => turno.id === id);
        if(!turno){
            //Tiro algun error de que no hay uno con ese id
        }
        return turno;
    }

    getTurnos(){
        return this.turnos;
    }

    getTurnosDisponibles(){
        return this.turnos.filter(turno => turno.EstadoTurno === EstadoTurno.DISPONIBLE)
    }

    eliminarTurno(id){
        this.validarId(id)
        
    }

    validarTurno(turno){
        if(!(turno instanceof Turno)){
            //excepcion
        }
    }

    crearTurno(turno){
        this.validarTurno(turno)
        this.turnos.push(turno)
    }


}
