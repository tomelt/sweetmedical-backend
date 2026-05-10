export default class SedeService {
    constructor(sedeRepository) {
        this.sedeRepository = sedeRepository;
    }

    async create(data) {
        
        return await this.sedeRepository.create(data);
    }

    async delete(id) {
        this.validarSede(id);
        await this.sedeRepository.delete(id);
    }
}