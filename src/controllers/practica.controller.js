import { PracticaService } from "../services/practica.service.js";
//Importar lo de zod
export class PracticaController {
    constructor({ practicaService = new PracticaService() } = {}) {
        this.practicaService = practicaService;
    }

    //TODO
    //Post Practica
    createPractica(req, res) {
        // TODO: crear el validador
        const dataPractica = validateZod.validarPractica(req.body);

        return this.practicaService
            .createPractica(req.params.id, dataPractica)
            .then((practica) => res.status(201).json(practica));
    }

    //Get Practicas
    getpracticas(req, res) {
        //TODO: querys??
        return this.practicaService
            .getpracticas(req.params.id)
            .then((practica) => res.status(200).json(practica));
    }

    //Get Practica
    getPractica(req, res) {
        //TODO: querys??
        return this.practicaService
            .getPractica(req.params.id, req.params.idPractica)
            .then((practica) => res.status(200).json(practica));
    }

    //Put o Patch Practica
    updatePractica(req, res) {
        //lo que valide zod depende de si put o patch - ver si cambiar lo de abajo
        const dataPractica = validateZod.validarPractica(req.body);

        return this.practicaService
            .updatePractica(req.params.id, req.params.idPractica, dataPractica)
            .then((practica) => res.status(200).json(practica));
    }

    //Delete Practica
    deletePractica(req, res) {
        return this.practicaService
            .deletePractica(req.params.id, req.params.idPractica)
            .then(() => res.status(204).json({}));
    }

}