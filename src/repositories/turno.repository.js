import TurnoModel from '../schemas/bdSchemas/turno.schema.js';

export default class TurnoRepository {
    constructor(){
        this.turno = TurnoModel;
    }

    //YA DEVUELVE UNA PROMISE???
    findById(id) {
        return this.turno.findById(id)
    }

    findAllDisponibles(filtro) {
        return this.turno.find(filtro);
    }

    save(data) {
        return this.turno.create(data);
    }

    delete(id) {
        return this.turno.findByIdAndDelete(id);
    }
}