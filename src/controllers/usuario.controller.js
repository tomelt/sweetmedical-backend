import UsuarioService from "../services/usuario.service.js";
import UsuarioValidator from "../validators/usuario.validator.js";

export default class UsuarioController{

    constructor({usuarioService = new UsuarioService()} = {}){
        this.usuarioService = usuarioService;
        this.usuarioValidator = new UsuarioValidator();
    }

    getUsuarios(req, res, next){
        return this.usuarioService.findAll()
        .then(usuarios => res.status(200).json(usuarios))
        .catch(next);
    }

    createUsuario(req, res, next){
        const data = this.usuarioValidator.validarUsuario(req.body)
        return this.usuarioService.create(data)
        .then(usuario => res.status(201).json(usuario))
        .catch(next);
    }

    getUsuarioById(req, res, next){
        return this.usuarioService.getById(req.params.id)
        .then(usuario => res.status(200).json(usuario))
        .catch(next);
    }

    updateUsuario(req, res, next){
        return this.usuarioService.update(req.params.id, req.body)
        .then(usuario => res.status(200).json(usuario))
        .catch(next);
    }

    deleteUsuario(req, res, next){
        return this.usuarioService.delete(req.params.id)
        .then(() => res.sendStatus(204))
        .catch(next);
    }

}