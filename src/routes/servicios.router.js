import express from "express";
import EspecialidadController from "../controllers/especialidad.controller.js";
import PracticaController from "../controllers/practica.controller.js";

const especialidadController = new EspecialidadController();
const practicaController = new PracticaController();

const router = express.Router();

router
    .route("/especialidades")
    .post((req, res, next) => especialidadController.createEspecialidad(req, res, next))
    .get((req, res, next) => especialidadController.getEspecialidades(req, res, next))

router
    .route("/especialidades/:id")
    .get((req, res, next) => especialidadController.getEspecialidad(req, res, next))
    .post((req, res, next) => especialidadController.postNuevaPractica(req, res, next))

router
    .route("/practicas")
    .post((req, res, next) => practicaController.createPractica(req, res, next))
    .get((req, res, next) => practicaController.getPracticas(req, res, next))

router
    .route("/practicas/:id")
    .get((req, res, next) => practicaController.getPractica(req, res, next))


export default router;