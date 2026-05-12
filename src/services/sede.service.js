import { SedeNotFound } from "../errors/sede.errors.js";

export default class SedeService {
    constructor(sedeRepository) {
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
}