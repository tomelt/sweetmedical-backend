export default class MedicoController {
    constructor(medicoService) {
        this.medicoService = medicoService;
    }

    async create(req, res, next) {
        const data = zodValidator.validarMedico(req.body);
        try {
            const medico = await this.medicoService.create(data);
            res.status(201).json(medico);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            await this.medicoService.delete(req.params.id);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    }
    
}

