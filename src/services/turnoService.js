const TurnoRepository = require('../repositories/turnoRepository');

class turnoService{
    constructor({turnoRepository = TurnoRepository.instance()} = {}){    //Si no hay repositorio, crea uno
        this.turnoRepository = turnoRepository;
    };

    getTurnos(){
        return this.turnoRepository.getTurnosDisponibles();
    };

    getTurnoPorId(id){
        return this.turnoRepository.getTurnoPorId(id);
    };

    /*
    crearTurno(turno){
        if(!error){
            this.turnoRepository.crearTurno(turno);
            MENSAJE SUCCESS
        }
        MENSAJE ERROR
    }
*/

}