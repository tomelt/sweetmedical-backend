import Paciente from "../models/paciente"
import Turno from "../models/turno"
import EstadoTurno from "../models/estadoTurno"
import Sede from "../models/sede"
import EstadoTurno from "../models/estadoTurno"
import Practica from "../models/practica.model"

class turnoRepository{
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

    validarId(id){
        console.log("Validando id. ID:", id)
        if(!Number.isInteger(id) || id <= 0){
            console.error("El id es Invalido. ID:", id)
            //TODO: excepcion
        }
        console.log("Id validado correctamente")
        return;
    }

    findById(id){
        this.validarId(id)
        const turno = this.turnos.find(turno => turno.id === id);
        if(!turno){
            console.error("No se ha encontrado un turno con el id:", id)
            // TODO: Excepcion adentro del reject return Promise.reject() 
        }
        return Promise.resolve(turno);
    }

    findByMedico(idMedico){
        console.log("Filtrando Por id de Medico. ID:", idMedico)
        const turnos = this.turnos.filter(turno => turno.getMedico().getId() === idMedico)
        console.log("Resultados del filtro:", turnos)
        return Promise.resolve(turnos)
    }

    findByFecha(fechaDesde, fechaHasta){
        console.log("Filtrando por limite de fechas. \n FechaDesde:", fechaDesde, "FechaHasta:", fechaHasta)
        const turnos = this.turnos.filter(turno => turno.estaEntre(fechaDesde, fechaHasta))
        console.log("Resultados del filtro:", turnos)
        return Promise.resolve(turnos)
    }

    findByMedicoAndFechaBetween(idMedico, fechaDesde, fechaHasta){
        console.log("Filtrando por medico y fecha\n Medico:", idMedico, "FechaDesde:", fechaDesde, "FechaHasta:", fechaHasta)
        const turnos = this.turnos.filter(turno => turno.getMedico().getId() === idMedico && turno.estaEntre(fechaDesde, fechaHasta))
        console.log("Resultado del filtrado:", turnos)
        return Promise.resolve(turnos)
    }

    getTurnos(){
        console.log("Devolviendo lista de largo:", this.turnos.length)
        return Promise.resolve(this.turnos);
    }

    getTurnosDisponibles(){
        return
    }

    delete(id){
        console.log("Eliminando Turno ID:", id)
        const index = this.turnos.findIndex(turno => turno.id === id);
        if (index === -1) {
            console.error("No se encontro un turno con el ID:", id)
            //throw new Error(`No existe turno con ID: ${id}`);
        }
        console.log("Se eliminara el turno con ID:", id)
        const turnoEliminado = this.turnos[index];
        this.turnos.splice(index, 1);
        console.log("Se elimino el turno correctamente. ID:", id)
        return Promise.resolve("Se elimino el turno correctamente. ID:", id);

    }

    save(turno){
        console.log("Guardando turno. ID Turno:", this.nextId, "ID Medico:", turno.getMedico(), "ID Paciente:", turno.getPaciente())
        const turnoAPushear = new Turno(this.nextId, turno.getMedico(), turno.getPaciente(), turno.getFecha(), turno.getSede(),
        turno.getPractica(), EstadoTurno.CONFIRMADO, [], turno.getCosto())
        this.turnos.push(turnoAPushear);
        this.nextId ++
        console.log("Turno guardado con id:", turnoAPushear.getId(), "\n Siguiente id:", this.nextId)
        return Promise.resolve("Turno creado correctamente")
    }


}
