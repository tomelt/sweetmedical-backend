import { PracticaService } from "../services/practica.service.js";

export class PracticaController {
    constructor({ practicaService = new PracticaService() } = {}) {
        this.practicaService = practicaService;
    }

    //TODO
    getpracticas(req, res){}
    createPractica(req, res){}
    updatePractica(req, res){}
    deletePractica(req, res){}
    getPractica(req, res){}
}