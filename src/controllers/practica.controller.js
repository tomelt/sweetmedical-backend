import PracticaService from "../services/practica.service.js"
import ServiciosValidador from "../validators/servicios.validator.js";

export default class PracticaController {
    constructor({ practicaService = new PracticaService() } = {}) {
        this.practicaService = practicaService;
        this.serviciosValidador = new ServiciosValidador();  
    }
    /*
     En la bd voy a guardar una lista de practicas para estandarizar
    {
        id: 
        nombre:
    }
    */
    createPractica(req, res, next) {
        const dataPractica = this.serviciosValidador.validarPractica(req.body);
        return this.practicaService
            .createPractica(dataPractica)
            .then((practica) => res.status(201).json(practica))
            .catch(next)
    }
    getPracticas(req, res, next) {
        return this.practicaService
            .findPracticas()
            .then((practicas) => res.status(200).json(practicas))
            .catch(next);
    }
    getPractica(req, res, next) {
        return this.practicaService
            .findPractica(req.params.id)
            .then((practica) => res.status(200).json(practica))
            .catch(next);
    }
}
