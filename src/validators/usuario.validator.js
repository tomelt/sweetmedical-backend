import { usuarioSchema } from "../schemas/zodSchemas/usuario.schema.js";
import { InvalidUsuarioError } from "../errors/usuario.errors.js";

export default class UsuarioValidator {
    validarUsuario(unUsuario) {
        const resultado = usuarioSchema.safeParse(unUsuario);
        
        if (!resultado.success) {
            throw new InvalidUsuarioError(unUsuario);
        }

        return resultado.data;
    }
}

