import UsuarioService from "../services/usuario.service.js";

export default class UsuarioController{

    constructor({usuarioService = new UsuarioService()} = {}){
        this.usuarioService = usuarioService;
    }

    getUsuarios(req, res, next){
        return this.usuarioService.findAll()
        .then(usuarios => res.status(200).json(usuarios))
        .catch(next);
    }

    createUsuario(req, res, next){
        return this.usuarioService.create(req.body)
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