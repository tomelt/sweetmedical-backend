import { z } from 'zod';
import { InvalidUsuarioError } from '../errors/usuario.errors.js';

// Esquema base de usuario
const usuarioSchema = z.object({
    nombreUsuario: z.string()
        .min(3, 'El nombre de usuario debe tener al menos 3 caracteres')
        .max(50, 'El nombre de usuario no puede tener más de 50 caracteres'),
    
    contrasenia: z.string()
        .min(4, 'La contraseña debe tener al menos 4 caracteres'),
    
    rol: z.enum(['paciente', 'medico'], {
        errorMap: () => ({ message: 'El rol debe ser "paciente" o "medico"' })
    }),
    
    nombre: z.string().optional(),
    dni: z.string().optional(),
    apellido: z.string().optional(),
    obraSocial: z.string().optional().nullable(),
    plan: z.string().optional().nullable(),
    matricula: z.string().optional(),
    especialidades: z.array(z.string()).optional().default([])
}).superRefine((data, ctx) => {
    if (data.rol === 'paciente') {
        if (!data.dni) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['dni'],
                message: 'El DNI es obligatorio para pacientes'
            });
        } else if (!/^\d{7,8}$/.test(data.dni)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['dni'],
                message: 'El DNI debe tener 7 u 8 dígitos'
            });
        }
        
        if (!data.apellido) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['apellido'],
                message: 'El apellido es obligatorio para pacientes'
            });
        } else if (data.apellido.length < 2) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['apellido'],
                message: 'El apellido debe tener al menos 2 caracteres'
            });
        }
        
        if (!data.nombre) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['nombre'],
                message: 'El nombre es obligatorio para pacientes'
            });
        } else if (data.nombre.length < 2) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['nombre'],
                message: 'El nombre debe tener al menos 2 caracteres'
            });
        }
    }
    
    if (data.rol === 'medico') {
        if (!data.matricula) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['matricula'],
                message: 'La matrícula es obligatoria para médicos'
            });
        } else if (!/^\d{4,8}$/.test(data.matricula)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['matricula'],
                message: 'La matrícula debe tener entre 4 y 8 dígitos'
            });
        }
        
        if (!data.nombre) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['nombre'],
                message: 'El nombre es obligatorio para médicos'
            });
        } else if (data.nombre.length < 2) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['nombre'],
                message: 'El nombre debe tener al menos 2 caracteres'
            });
        }
    }
});

export default class UsuarioValidator {
    validarUsuario(unUsuario) {
        const resultado = usuarioSchema.safeParse(unUsuario);
        
        if (!resultado.success) {
            // Acceder a los errores correctamente
            const erroresZod = resultado.error.issues || resultado.error.errors || [];
            
            // Transformar errores a formato amigable
            const erroresFormateados = erroresZod.map(err => ({
                campo: err.path?.join('.') || 'general',
                mensaje: err.message || 'Error de validación',
                codigo: err.code || 'unknown'
            }));
            
            const erroresPorCampo = {};
            erroresFormateados.forEach(err => {
                erroresPorCampo[err.campo] = err.mensaje;
            });
            
            throw new InvalidUsuarioError(unUsuario, erroresPorCampo, erroresFormateados);
        }

        return resultado.data;
    }
}