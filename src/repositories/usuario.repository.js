import { UsuarioModel } from "../schemas/bdSchemas/usuario.schema.js";

export class UsuarioRepository{

    constructor(){
        this.model = UsuarioModel;
    }

    findAll() {
        return this.model.find();
    }

    findById(id) {
        return this.model.findById(id);
    }

    findByUsername(nombreUsuario) {
        return this.model.findOne({ nombreUsuario });
    }

    create(data) {
        return this.model.create(data);
    }

    update(id, data) {
        return this.model.findByIdAndUpdate(
        id,
        { $set: data },
        {
            new: true,
            runValidators: true
        }
    );
}

    delete(id) {
        return this.model.findByIdAndDelete(id);
    }
    
}