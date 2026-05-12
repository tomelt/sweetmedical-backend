import { PracticaModel } from "../schemas/bdSchemas/practica.schema.js";
export default class PracticaRepository {
    constructor() {
        this.practicaModel = PracticaModel;
    }

    createPractica(nuevaPractica) {
        return this.practicaModel
            .create(nuevaPractica)
            .then((practica) => {
                this.toDTO(practica)
            });
    }
    findPracticas() {
        return this.practicaModel.find().select('_id nombre');
    }

    findPractica(idPractica) {
        return this.practicaModel.findById(idPractica).select('_id nombre');
    }

    toDTO(practica) {
        return {
            _id: practica._id,
            nombre: practica.nombre
        };
    }
}