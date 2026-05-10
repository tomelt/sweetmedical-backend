import express from "express";
import { DisponibilidadController } from "../controllers/disponibilidad.controller.js";
import { EspecialidadController } from "../controllers/especialidad.controller.js";
import { PracticaController } from "../controllers/practica.controller.js";
import { MedicoController } from "../controllers/medico.controller.js";

const disponibilidadController = new DisponibilidadController();
const especialidadController = new EspecialidadController();
const practicaController = new PracticaController()
const medicoController = new MedicoController();

const router = express.Router();

router
  .route("/:id/disponibilidades")
  .get((req, res) => disponibilidadController.getDisponibilidadesHoraria(req, res))
  .post((req, res) => disponibilidadController.createDisponibilidadHoraria(req, res));

router
  .route("/:id/disponibilidades/:idDisponibilidad")
  .put((req, res) => disponibilidadController.updateDisponibilidadHoraria(req, res))
  .delete((req, res) => disponibilidadController.deleteDisponibilidadHoraria(req, res))
  .get((req, res) => disponibilidadController.getDisponibilidadHoraria(req, res));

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
router
  .route()
  .post((req, res) => medicoController.create(req, res));

export default router;
