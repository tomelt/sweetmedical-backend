import { PracticaModel } from "../schemas/bdSchemas/practica.schema.js";
import Practica from "../models/practica.model.js";

export default class PracticaRepository {
    constructor() {
        this.practicaModel = PracticaModel;
    }

    createPractica(nuevaPractica) {
        return this.practicaModel
            .create(nuevaPractica)
            .then((practica) => {
                return this.toDTO(practica)
            });
    }

    findPracticas() {
        return this.practicaModel.find()
            .then((practicas) => {
                return practicas.map(p => this.toDTO(p))
            });
    }

    findPractica(idPractica) {
        return this.practicaModel.findById(idPractica)
            .then((practica) => {
                if (!practica) return null;

                return this.toDTO(practica)
            });;
    }

    findPracticasByIds(idsPracticas) {
        return this.practicaModel.find({ _id: { $in: idsPracticas } });
    }

    findPracticaByNombreOrCodigo(nombre, codigo) {
        return PracticaModel.findOne({
            $or: [{ nombre }, { codigo }]
        });
    }

    toDTO(practica) {
        return {
            id: practica._id,
            nombre: practica.nombre,
            codigo: practica.codigo
        }
    }
}