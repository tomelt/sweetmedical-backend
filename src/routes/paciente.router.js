import express from "express";
import PacienteController from "../controllers/paciente.controller.js";
import { validateCreatePaciente } from "../middleware/paciente.validator.middleware.js";

const pacienteController = new PacienteController();
const router = express.Router();


//  /paciente/
router
    .route("/")
    .get((req, res, next) => pacienteController.getPacientes(req, res, next))
    .post(validateCreatePaciente, (req, res, next) => pacienteController.createPaciente(req, res, next));

router 
    .route("/:id")
    .get((req, res, next) => pacienteController.getPacienteById(req, res, next))
    .patch((req, res, next) => pacienteController.updatePaciente(req, res, next))
    .delete((req, res, next) => pacienteController.deletePaciente(req, res, next)); //solo para probar la DB

router 
    .route("/:id/turnos")
    .get((req, res, next) => pacienteController.getTurnosPaciente(req, res, next));

export default router;