export default class MedicoController {
    constructor(medicoService) {
        this.medicoService = medicoService;
    }

    async create(req, res) {
        const data = zodValidator.validarMedico(req.body);
        try {
            const medico = await this.medicoService.create(data);
            res.status(201).json(medico);
        } catch (error) {
            const status = error.status || 500;
            res.status(status).json({ error: error.message });
        }
    }

    async delete(req, res) {
        try {
            await this.medicoService.delete(req.params.id);
            res.status(204).send();
        } catch (error) {
            const status = error.status || 500;
            res.status(status).json({ error: error.message });
        }
    }
    
}

