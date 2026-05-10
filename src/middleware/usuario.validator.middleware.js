import { body, validationResult } from "express-validator";
import { UsuarioValidation } from "../errors/usuario.errors.js";

//DPS lo maneja el front calculo
export const validateCreateUsuario = [
    body("nombreUsuario").notEmpty().withMessage("El nombre es obligatorio"),
    body("contrasenia").isLength({ min: 3 }).withMessage("La contrasenia debe tener al menos 3 caracteres"),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return next(new UsuarioValidation(
                "Error de validación",
                errors.array()
            ));
        }
        next();
    }
];