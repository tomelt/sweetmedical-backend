const TurnoService= require('../services/turnoService')

class TurnoController{
    constructor({turnoService = TurnoService.instance()} = {}){
        this.turnoService = turnoService;
    }

// return this.turnoService.metodo().then(devuelvo CODIGO)

    getTurnoPorId(req, res){
        return
    }

    getTurnos(req, res){
        return
    }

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