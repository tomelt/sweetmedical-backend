import express from "express";
import MedicoController from "../controllers/medico.controller.js";
import DisponibilidadController from "../controllers/disponibilidad.controller.js";

const medicoController = new MedicoController();
const disponibilidadController = new DisponibilidadController();

const router = express.Router();

router
  .route("/")
  .post((req, res, next) => medicoController.create(req, res, next));

router
  .route("/:id")
  .delete((req, res, next) => medicoController.delete(req, res, next));

router
  .route("/:id/disponibilidades")
  .get((req, res, next) => disponibilidadController.findAll(req, res, next))
  .post((req, res, next) => disponibilidadController.create(req, res, next));

router
  .route("/:id/disponibilidades/:idDisponibilidad")
  .patch((req, res) => disponibilidadController.update(req, res))
  .delete((req, res, next) => disponibilidadController.delete(req, res, next))

router
  .route("/:id/turnos")  //Si quiero ver los detalles de algun turno que tiene, hace el get a /turnos/:idTurno
  .get((req, res) => medicoController.getTurnosMedico(req, res));

export default router;
