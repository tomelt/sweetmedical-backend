import { PracticaService } from "../services/practica.service.js";
import zodValidator from "../validators/zod.validator.js";
export class PracticaController {
    constructor({ practicaService = new PracticaService() } = {}) {
        this.practicaService = practicaService;
    }

    //Post 
    createPractica(req, res) {
        const dataPractica = validateZod.validarPractica(req.body);
        return this.practicaService
            .createPractica(req.params.id, dataPractica)
            .then((practica) => res.status(201).json(practica))
            .catch(next);
    }

    //Delete 
    deletePractica(req, res) {
        return this.practicaService
            .deletePractica(req.params.id, req.params.idPractica)
            .then(() => res.status(204).json({}))
            .catch(next);
    }
    
    //Get Ps
    getpracticas(req, res) {
        return this.practicaService
            .getpracticas(req.params.id)
            .then((practica) => res.status(200).json(practica))
            .catch(next);
    }

    //Get P
    getPractica(req, res) {
        return this.practicaService
            .getPractica(req.params.id, req.params.idPractica)
            .then((practica) => res.status(200).json(practica))
            .catch(next);
    }

    //Patch 
    updatePractica(req, res) {
        const dataPractica = validateZod.validarPracticaUpdate(req.body);
        return this.practicaService
            .updatePractica(req.params.idPractica, dataPractica)
            .then((practica) => res.status(200).json(practica))
            .catch(next);
    }
}