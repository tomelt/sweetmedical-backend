import express from "express";
import { MedicoController } from "../controllers/medico.controller.js";

const medicoController = new MedicoController();

const router = express.Router();

router
  .route("/")
  .post((req, res, next) => medicoController.create(req, res, next));

router
  .route("/:id")
  .delete((req, res, next) => medicoController.delete(req, res, next));
/*
router
  .route("/:id/disponibilidades")
  .get((req, res, next) => medicoController.getDisponibilidadesHoraria(req, res, next))
  .post((req, res, next) => medicoController.createDisponibilidadHoraria(req, res, next));

router
  .route("/:id/disponibilidades/:idDisponibilidad")
  .put((req, res, next) => medicoController.updateDisponibilidadHoraria(req, res, next))
  .delete((req, res, next) => medicoController.deleteDisponibilidadHoraria(req, res, next))
  .get((req, res, next) => medicoController.getDisponibilidadHoraria(req, res, next));
*/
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
  .put((req, res, next) => medicoController.updatePractica(req, res, next))
  .delete((req, res, next) => medicoController.deletePractica(req, res, next))
  .get((req, res, next) => medicoController.getPractica(req, res, next));


export default router;
