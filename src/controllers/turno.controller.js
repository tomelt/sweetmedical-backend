import TurnoService from '../services/turno.service.js';

class TurnoController {
    constructor({turnoService = TurnoService.instance()} = {}){
        this.turnoService = turnoService;
    }

    getTurnoPorId(req, res){
        return
    }

    getTurnos(req, res){
        return
    }

    // No es necesario crear un turno => la agenda crea turnos por defecto
    createTurno(req, res){
        return
    }

    updateTurno(req, res){
        return
    }

    deleteTurno(req, res){
        return
    }

}