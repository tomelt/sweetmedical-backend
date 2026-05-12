import express from "express";
import MedicoController from "../controllers/medico.controller.js";
import MedicoService from "../services/medico.service.js";
import MedicoRepository from "../repositories/medico.repository.js";
import DisponibilidadController from "../controllers/disponibilidad.controller.js";
import DisponibilidadService from "../services/disponibilidad.service.js";
import DisponibilidadRepository from "../repositories/disponibilidad.repository.js";

const medicoRepository = new MedicoRepository();
const medicoService = new MedicoService(medicoRepository);
const medicoController = new MedicoController(medicoService);

const disponibilidadRepository = new DisponibilidadRepository();
const disponibilidadService = new DisponibilidadService(medicoRepository, disponibilidadRepository);
const disponibilidadController = new DisponibilidadController(disponibilidadService);

const router = express.Router();

router
  .route("/")
  .post((req, res, next) => medicoController.create(req, res, next));

router
  .route("/:id")
  .delete((req, res, next) => medicoController.delete(req, res, next));

router
  .route("/:id/disponibilidades")
  .post((req, res, next) => disponibilidadController.create(req, res, next))
  .get((req, res, next) => disponibilidadController.findAll(req, res, next));

router
  .route("/:id/disponibilidades/:disponibilidadId")
  .delete((req, res, next) => disponibilidadController.delete(req, res, next))
  .patch((req, res, next) => disponibilidadController.update(req, res, next))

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


export default router;
