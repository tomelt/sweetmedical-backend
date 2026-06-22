import { SedeNotFound } from "../errors/medico.errors.js";
import SedeRepository from "../repositories/sede.repository.js";

export default class SedeService {
    constructor({sedeRepository = new SedeRepository()} = {}) {
        this.sedeRepository = sedeRepository;
    }

    create(data) {
        return this.sedeRepository.create(data);
    }

    delete(id) {
        return this.validarSede(id)
            .then(() => this.sedeRepository.delete(id));
    }

    validarSede(sedeId) {
        return this.sedeRepository.findById(sedeId)
            .then((sede) => {
                if (!sede) {
                    throw new SedeNotFound(sedeId);
                }
                return sede;
            });
    }

    findAll() {
        return this.sedeRepository.findAll()
    }

}