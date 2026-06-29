import UsuarioService from "../services/usuario.service.js";
import UsuarioValidator from "../validators/usuario.validator.js";
import jwt from 'jsonwebtoken';
import { InvalidUsuarioError } from "../errors/usuario.errors.js";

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

    createUsuario(req, res, next) {
        try {
            // Validar y capturar errores específicos
            const data = this.usuarioValidator.validarUsuario(req.body);
            
            return this.usuarioService.create(data)
            .then(usuarioId => {
                return this.usuarioService.getById(usuarioId)
                    .then(usuario => {
                        const token = jwt.sign(
                            { 
                                id: usuario._id, 
                                rol: usuario.rol, 
                                nombre: usuario.nombreUsuario 
                            },
                            process.env.JWT_SECRET || 'mi-secreto-temporal',
                            { expiresIn: '8h' }
                        );
                        
                        res.status(201).json({ 
                            usuario: {
                                id: usuario._id,
                                nombreUsuario: usuario.nombreUsuario,
                                rol: usuario.rol
                            },
                            token: token
                        });
                    });
            })
            .catch(next);
        } catch (error) {
            // Si es error de validación, devolver errores detallados
            if (error instanceof InvalidUsuarioError) {
                return res.status(400).json({
                    error: 'Error de validación',
                    errores: error.errores,        // { campo: 'mensaje' }
                    erroresDetallados: error.erroresDetallados
                });
            }
            next(error);
        }
    }

    getUsuarios(req, res, next){
        return this.usuarioService.findAll()
        .then(usuarios => res.status(200).json(usuarios))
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