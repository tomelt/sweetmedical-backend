export default class TurnoService {
    constructor(turnoRepository) {
        this.turnoRepository = turnoRepository;
    }
    //TODO necesito ayuda de rama
    toDto(turno) {
        return {
            
        };
    }
    
    findById(id) {
        return this.turnoRepository.findById(id).then(turno => {
            if (!turno) {
                throw new TurnoNotFound(id);
            }
            return this.toDto(turno);
        });
    }

    findAllDisponibles(filtro) {
        return this.turnoRepository.findAllDisponibles(filtro).then(turnos => {
            return turnos.map(turno => this.toDto(turno));
        });
    }

    create(data) {
        return this.turnoRepository.save(data).then(turno => {
            return this.toDto(turno);
        });
    }

    update(id, data) {
        return this.turnoRepository.update(id, data).then(turno => {
            return this.toDto(turno);
        });
    }
}