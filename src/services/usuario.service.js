import { UsuarioRepository } from "../repositories/usuario.repository.js";
import { DatabaseError } from "../errors/mongoose.errors.js";
import { UsuarioError, UsuarioNotFound } from "../errors/usuario.errors.js";
import PacienteService from "../services/paciente.service.js";
import MedicoService from "../services/medico.service.js";

export default class UsuarioService{
    constructor({
        usuarioRepository = new UsuarioRepository(),
        pacienteService = new PacienteService(),
        medicoService = new MedicoService()
    } = {}){
        this.usuarioRepository = usuarioRepository;
        this.pacienteService = pacienteService;
        this.medicoService = medicoService;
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

create(data) {
    
    this.validarDatosPerfil(data);
    
    return this.usuarioRepository.findByUsername(data.nombreUsuario)
        .then(usuarioExistente => {
            if (usuarioExistente) {
                //  Lanzar error con status 400
                const error = new Error('El nombre de usuario ya está en uso'); // Podria ser en el error handler pero bueno
                error.status = 400;
                error.name = 'UsuarioDuplicadoError';
                throw error;
            }
            
            return this.usuarioRepository.create(data);
        })
        .then(usuario => {
            
            if (data.rol === 'paciente') {
                const pacienteData = {
                    usuario: usuario._id,
                    dni: data.dni,
                    nombre: data.nombre,
                    apellido: data.apellido,
                    obraSocial: data.obraSocial || null,
                    plan: data.plan || null
                };
                
                return this.pacienteService.createPaciente(pacienteData)
                    .then(() => {
                        return usuario._id;
                    })
                    .catch(error => {
                        return this.usuarioRepository.delete(usuario._id)
                            .then(() => {
                                throw error;
                            });
                    });
            }
            
            if (data.rol === 'medico') {
                const medicoData = {
                    usuario: usuario._id,
                    matricula: data.matricula,
                    nombre: data.nombre,
                    especialidades: data.especialidades || []
                };
                
                return this.medicoService.create(medicoData)
                    .then(() => {
                        return usuario._id;
                    })
                    .catch(error => {
                        return this.usuarioRepository.delete(usuario._id)
                            .then(() => {
                                throw error;
                            });
                    });
            }
            
            return usuario._id;
        })
}

    validarDatosPerfil(data) {
        if (data.rol === 'paciente') {
            const required = ['dni', 'nombre', 'apellido'];
            const missing = required.filter(field => !data[field]);
            
            if (missing.length > 0) {
                throw new Error(`Faltan datos obligatorios para paciente: ${missing.join(', ')}`);
            }

            if (!/^\d{7,8}$/.test(data.dni)) {
                throw new Error('El DNI debe tener 7 u 8 dígitos');
            }
            
            if (data.nombre.trim().length < 2) {
                throw new Error('El nombre debe tener al menos 2 caracteres');
            }
            if (data.apellido.trim().length < 2) {
                throw new Error('El apellido debe tener al menos 2 caracteres');
            }
        }
        
        if (data.rol === 'medico') {
            const required = ['matricula', 'nombre'];
            const missing = required.filter(field => !data[field]);
            
            if (missing.length > 0) {
                throw new Error(`Faltan datos obligatorios para médico: ${missing.join(', ')}`);
            }
            
            if (!/^\d{4,8}$/.test(data.matricula)) {
                throw new Error('La matrícula debe tener entre 4 y 8 dígitos');
            }

            if (data.nombre.trim().length < 2) {
                throw new Error('El nombre debe tener al menos 2 caracteres');
            }
        }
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