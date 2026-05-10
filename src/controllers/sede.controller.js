import zodValidator from '../validators/zod.validator.js';

export default class SedeController {
    constructor(sedeService) {
        this.sedeService = sedeService;
    }

    async create(req, res, next) {
        try {
            const data = zodValidator.validarSede(req.body);
            const sede = await this.sedeService.create(data);
            res.status(201).json(sede);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            await this.sedeService.delete(req.params.id);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    }
}