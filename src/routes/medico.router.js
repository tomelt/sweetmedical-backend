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
  .route("/:id/especialidades")
  .get((req, res) => especialidadController.getEspecialidades(req, res))
  .post((req, res) => especialidadController.createEspecialidad(req, res));

router
  .route("/:id/especialidades/:idEspecialidad")
  .put((req, res) => especialidadController.updateEspecialidad(req, res))
  .delete((req, res) => especialidadController.deleteEspecialidad(req, res))
  .get((req, res) => especialidadController.getEspecialidad(req, res));

router
  .route("/:id/practicas")
  .get((req, res) => practicaController.getpracticas(req, res))
  .post((req, res) => practicaController.createPractica(req, res));

router
  .route("/:id/practicas/:idPractica")
  .put((req, res) => practicaController.updatePractica(req, res))
  .delete((req, res) => practicaController.deletePractica(req, res))
  .get((req, res) => practicaController.getPractica(req, res));

/*
router
  .route("/")
  .post((req, res, next) => medicoController.create(req, res, next));

router
  .route("/:id")
  .delete((req, res, next) => medicoController.delete(req, res, next));
*/
export default router;
