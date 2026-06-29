import { UsuarioRepository } from "../repositories/usuario.repository.js";
import { DatabaseError } from "../errors/mongoose.errors.js";
import { UsuarioError, UsuarioNotFound } from "../errors/usuario.errors.js";

export default class UsuarioService{
    constructor({usuarioRepository = new UsuarioRepository()} = {}){
        this.usuarioRepository = usuarioRepository;
    }

    findAll(){
        return this.usuarioRepository
        .findAll()
        .catch(error => {
            throw new DatabaseError(
                "Error obteniendo usuarios",
                error
            );
        });
    }

    login(nombreUsuario, contrasenia) {
    return this.usuarioRepository.findByUsername(nombreUsuario)
        .then(usuario => {
            if (!usuario || usuario.contrasenia !== contrasenia) {
                throw new UsuarioError(401, 'Credenciales inválidas');
            }
            return usuario;
        });
    }

    create(data){
        return this.usuarioRepository
        .create(data).then(usuario => usuario._id)
        .catch(error => {
            throw new DatabaseError(
                "Error creando usuario",
                error
            );
        });
    }

    getById(id){
        return this.usuarioRepository
        .findById(id)
        .then(usuario => {

            if(!usuario){
                throw new UsuarioNotFound(id);
            }

            return usuario;
        })
        .catch(error => {

            if(error instanceof UsuarioNotFound){
                throw error;
            }

            throw new DatabaseError(
                "Error obteniendo usuario",
                error
            );
        });
    }

    update(id, data){
        return this.usuarioRepository
        .update(id, data)
        .then(usuario => {

            if(!usuario){
                throw new UsuarioNotFound(id);
            }

            return usuario;
        })

        .catch(error => {

            if(error instanceof UsuarioNotFound){
                throw error;
            }

            throw new DatabaseError(
                "Error actualizando usuario",
                error
            );
        });
    }

    delete(id){
        return this.usuarioRepository
        .delete(id)
        .then(usuario => {
            if(!usuario){
                throw new UsuarioError(id);
            }
            return usuario;
        })
        .catch(error => {
            if(error instanceof UsuarioError){
                throw error;
            }
            throw new DatabaseError(
                "Error eliminando usuario",
                error
            );
        });
    }

}