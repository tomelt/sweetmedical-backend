import UsuarioService from "../services/usuario.service.js";
import UsuarioValidator from "../validators/usuario.validator.js";

export default class UsuarioController{

    constructor({usuarioService = new UsuarioService()} = {}){
        this.usuarioService = usuarioService;
        this.usuarioValidator = new UsuarioValidator();
    }

    login(req, res, next) {
        const { nombreUsuario, contrasenia } = req.body;
        return this.usuarioService.login(nombreUsuario, contrasenia)
            .then(usuario => {
                const token = jwt.sign(
                    { id: usuario._id, rol: usuario.rol, nombre: usuario.nombreUsuario },
                    process.env.JWT_SECRET,
                    { expiresIn: '8h' }
                );
                res.status(200).json({ token });
            })
            .catch(next);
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