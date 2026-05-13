import express from "express";
import MedicoController from "../controllers/medico.controller.js";

const medicoController = new MedicoController();

const router = express.Router();

router
  .route("/")
  .post((req, res, next) => medicoController.createMedico(req, res, next));

router
  .route("/:id")
  .delete((req, res, next) => medicoController.deleteMedico(req, res, next));

router
  .route("/:id/disponibilidades")
  .get((req, res, next) => medicoController.findAll(req, res, next))
  .post((req, res, next) => medicoController.createDisponibilidad(req, res, next));

router
  .route("/:id/disponibilidades/:idDisponibilidad")
  .patch((req, res) => medicoController.updateDisponibilidad(req, res))
  .delete((req, res, next) => medicoController.deleteDisponibilidad(req, res, next))

router
  .route("/:id/especialidades")
  .get((req, res, next) => medicoController.getEspecialidades(req, res, next))
  .post((req, res, next) => medicoController.createEspecialidad(req, res, next));

router
  .route("/:id/especialidades/:idEspecialidad")
  .delete((req, res, next) => medicoController.deleteEspecialidad(req, res, next))
  .get((req, res, next) => medicoController.getEspecialidad(req, res, next));

router
  .route("/:id/practicas")
  .get((req, res, next) => medicoController.getPracticas(req, res, next))
  .post((req, res, next) => medicoController.createPractica(req, res, next));

router
  .route("/:id/practicas/:idPractica")
  .patch((req, res, next) => medicoController.updatePractica(req, res, next))
  .delete((req, res, next) => medicoController.deletePractica(req, res, next))
  .get((req, res, next) => medicoController.getPractica(req, res, next));


router
  .route("/:id/turnos")  //Si quiero ver los detalles de algun turno que tiene, hace el get a /turnos/:idTurno
  .get((req, res) => medicoController.getTurnosMedico(req, res));

export default router;
