// src/middleware/paciente.validator.middleware.js
import { body, validationResult } from "express-validator";
import { PacienteValidationError } from "../errors/paciente.errors.js";

//DPS lo maneja el front calculo
export const validateCreatePaciente = [
    body("usuario").notEmpty().withMessage("El usuario es obligatorio")
        .isMongoId().withMessage("El usuario debe ser un ID válido"),
    body("dni").notEmpty().withMessage("El DNI es obligatorio")
        .isNumeric().withMessage("El DNI debe ser un número"),
    body("nombre").notEmpty().withMessage("El nombre es obligatorio"),
    body("apellido").notEmpty().withMessage("El apellido es obligatorio"),
    body("obraSocial").notEmpty().withMessage("La obra social es obligatoria"),
    body("plan").notEmpty().withMessage("El plan es obligatorio"),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return next(new PacienteValidationError(
                "Error de validación",
                errors.array()
            ));
        }
        next();
    }
];