import TurnoService from '../services/turno.service.js';

class TurnoController {
    constructor({turnoService = TurnoService.instance()} = {}){
        this.turnoService = turnoService;
    }

    static instance() {
        this._instance ||= new this();
        return this._instance;
    }

    getTurnoPorId(req, res){
        return this.turnoService.findBy(req.params.id).
        then(turno => res.status(200).json(turno)).
        catch(error => res.status(404).json({error: error.message}))
    }

    getTurnosDisponibles(req, res){
        // return this.turnoService.findTurnosDisponibles(req.body) TODO: ver que recibe el body
    }

    createTurno(req, res){
        // return this.turnoService.reservarTurno(req.body) TODO: Ver tema body
    }

    updateTurno(req, res){
        return this.turnoService.update(req.params.id, req.body).
        then(turno => res.status(200).json(turno)).
        catch(error => res.status(400).json({error: error.message})) // TODO: evaluar si no existe o no se puede modificar
    }

    deleteTurno(req, res){
        return this.turnoService.eliminarTurno(req.params.id, req.body).
        then(turno => res.status(200).json(turno)).
        catch(error => res.status(404).json({error: error.message}))
    }

}