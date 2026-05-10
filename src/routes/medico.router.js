import express from "express";
import { MedicoController } from "../controllers/medico.controller.js";

const medicoController = new MedicoController();

const router = express.Router();

router
  .route("/:id/disponibilidades")
  .get((req, res) => medicoController.getDisponibilidadesHoraria(req, res))
  .post((req, res) => medicoController.createDisponibilidadHoraria(req, res));

router
  .route("/:id/disponibilidades/:idDisponibilidad")
  .put((req, res) => medicoController.updateDisponibilidadHoraria(req, res))
  .delete((req, res) => medicoController.deleteDisponibilidadHoraria(req, res))
  .get((req, res) => medicoController.getDisponibilidadHoraria(req, res));

router
  .route("/:id/turnos")  //Si quiero ver los detalles de algun turno que tiene, hace el get a /turnos/:idTurno
  .get((req, res) => medicoController.getTurnosMedico(req, res));

export default router;
