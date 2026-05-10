import zodValidator from '../validators/zod.validator.js';

export default class SedeController {
    constructor(sedeService) {
        this.sedeService = sedeService;
    }

    async create(req, res) {
        try {
            const data = zodValidator.validarSede(req.body);
            const sede = await this.sedeService.create(data);
            res.status(201).json(sede);
        } catch (error) {
            const status = error.status || 500;
            res.status(status).json({ error: error.message });
        }
    }

    async delete(req, res) {
        try {
            await this.sedeService.delete(req.params.id);
            res.status(204).send();
        } catch (error) {
            const status = error.status || 500;
            res.status(status).json({ error: error.message });
        }
    }
}